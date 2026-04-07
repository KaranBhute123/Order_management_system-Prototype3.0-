"""
Email Order Parser
Automatically extracts orders from inbound emails
Supports multiple email formats and attachment handling
"""

import re
import logging
from typing import Dict, List, Optional
from datetime import datetime
import json

logger = logging.getLogger(__name__)


class EmailOrderParser:
    """Parse email content to extract order details"""

    def __init__(self):
        self.item_patterns = [
            r'(\d+)\s*x?\s*([a-zA-Z\s]+?)(?:,|@|\$|₹)',  # "100 x samosas" or "50 dosa"
            r'([a-zA-Z\s]+?)\s*[-–]\s*(\d+)\s*(?:pc|pcs|items|units)?',  # "samosa - 100"
            r'(\d+)\s*(?:pc|pcs|units)\s+(?:of\s+)?([a-zA-Z\s]+)',  # "100 pcs of samosa"
        ]

        self.time_patterns = [
            r'(\d{1,2}):(\d{2})\s*(?:am|pm|AM|PM)',  # "2:30 PM"
            r'(?:by|at|deliver|delivery)\s+(\d{1,2}):?(\d{2})?\s*(?:am|pm)?',
            r'(\d{1,2})\s*(?:am|pm)',  # "2 PM"
        ]

        self.address_keywords = [
            'address', 'delivery', 'location', 'office', 'send to', 
            'deliver to', 'ship to', 'at', 'location:'
        ]

    def parse_email(self, subject: str, body: str, sender_email: str) -> Dict:
        """
        Parse email and extract order details
        
        Returns structured order data
        """
        parsed_order = {
            "channel": "email",
            "sender_email": sender_email,
            "items": self._extract_items(body),
            "quantity": self._extract_total_quantity(body),
            "delivery_address": self._extract_address(body),
            "delivery_time": self._extract_delivery_time(body),
            "special_instructions": self._extract_instructions(body),
            "billing_info": self._extract_billing_info(body),
            "estimated_total": self._estimate_total(self._extract_items(body)),
            "raw_email": {
                "subject": subject,
                "body": body
            }
        }
        
        return parsed_order

    def _extract_items(self, text: str) -> List[Dict]:
        """Extract menu items and quantities"""
        items = []
        lines = text.split('\n')
        
        for line in lines:
            # Skip irrelevant lines
            if len(line) < 3 or line.startswith('>'):
                continue
                
            for pattern in self.item_patterns:
                matches = re.finditer(pattern, line, re.IGNORECASE)
                for match in matches:
                    try:
                        # Try to extract quantity and item name
                        if len(match.groups()) >= 2:
                            qty_str = match.group(1)
                            item_name = match.group(2).strip()
                            
                            # Parse quantity
                            qty = int(qty_str) if qty_str.isdigit() else 1
                            
                            # Clean item name
                            item_name = re.sub(r'[^\w\s]', '', item_name).strip()
                            
                            if item_name and qty > 0:
                                items.append({
                                    "name": item_name,
                                    "quantity": qty,
                                    "unit_price": 0,  # To be filled from menu DB
                                    "total_price": 0
                                })
                    except (IndexError, ValueError) as e:
                        logger.warning(f"Error parsing item: {e}")
                        continue
        
        return items

    def _extract_total_quantity(self, text: str) -> int:
        """Calculate total items count"""
        items = self._extract_items(text)
        return sum(item["quantity"] for item in items)

    def _extract_address(self, text: str) -> Optional[str]:
        """Extract delivery address"""
        lines = text.split('\n')
        
        for i, line in enumerate(lines):
            # Look for address keywords
            for keyword in self.address_keywords:
                if keyword.lower() in line.lower():
                    # Address might be on same line or next few lines
                    address_line = line.split(':', 1)[-1].strip()
                    
                    if not address_line and i + 1 < len(lines):
                        address_line = lines[i + 1].strip()
                    
                    if address_line and len(address_line) > 5:
                        return address_line
        
        return None

    def _extract_delivery_time(self, text: str) -> Optional[str]:
        """Extract requested delivery time"""
        # Look for time patterns
        for pattern in self.time_patterns:
            match = re.search(pattern, text, re.IGNORECASE)
            if match:
                try:
                    hour = int(match.group(1))
                    minute = int(match.group(2)) if len(match.groups()) > 1 else 0
                    
                    # Adjust for AM/PM if present
                    if 'pm' in text[match.start():match.end()].lower() and hour < 12:
                        hour += 12
                    elif 'am' in text[match.start():match.end()].lower() and hour == 12:
                        hour = 0
                    
                    return f"{hour:02d}:{minute:02d}:00"
                except (ValueError, IndexError):
                    continue
        
        return None

    def _extract_instructions(self, text: str) -> str:
        """Extract special instructions"""
        special_keywords = [
            'note:', 'special:', 'instruction:', 'request:',
            'please:', 'make sure:', 'important:', 'urgent:'
        ]
        
        instructions = []
        for line in text.split('\n'):
            for keyword in special_keywords:
                if keyword.lower() in line.lower():
                    instruction = line.split(':', 1)[-1].strip()
                    if instruction:
                        instructions.append(instruction)
        
        return ' '.join(instructions) if instructions else ""

    def _extract_billing_info(self, text: str) -> Dict:
        """Extract billing preferences"""
        billing_info = {
            "billing_name": "",
            "account_type": "regular",
            "payment_method": "invoice"
        }
        
        # Look for account/billing references
        if 'usual account' in text.lower() or 'regular account' in text.lower():
            billing_info["account_type"] = "regular"
        
        if 'prepaid' in text.lower() or 'card' in text.lower() or 'upi' in text.lower():
            billing_info["payment_method"] = "prepaid"
        
        return billing_info

    def _estimate_total(self, items: List[Dict]) -> float:
        """Estimate order total (preliminary)"""
        # This is just an estimate, actual prices will come from menu DB
        # Default assume ₹250 per item for estimation
        return sum(item["quantity"] * 250 for item in items)


# Email webhook endpoint handler
def create_email_webhook_handler():
    """
    Create handler for email webhooks (e.g., SendGrid, Mailgun)
    To be integrated into main.py routes
    """
    from fastapi import APIRouter, Request
    
    router = APIRouter(prefix="/api/v1/email", tags=["Email Parser"])
    parser = EmailOrderParser()
    
    @router.post("/webhook")
    async def handle_email_webhook(request: Request):
        """
        Receive email from webhook service (SendGrid, Mailgun, etc.)
        
        Expected JSON format:
        {
            "from": "customer@email.com",
            "subject": "Order request",
            "text": "100 samosas, 50 dosa for tomorrow 2 PM",
            "html": "..."
        }
        """
        try:
            data = await request.json()
            
            subject = data.get("subject", "")
            body = data.get("text", "") or data.get("body", "")
            sender_email = data.get("from", "")
            
            logger.info(f"Processing email from {sender_email}")
            
            # Parse email
            parsed_order = parser.parse_email(subject, body, sender_email)
            
            # TODO: Match customer from sender_email
            # TODO: Validate items against menu
            # TODO: Create order in database
            # TODO: Send confirmation email to customer
            # TODO: Notify kitchen
            
            return {
                "status": "success",
                "order_id": None,  # Will be generated
                "parsed_data": parsed_order
            }
            
        except Exception as e:
            logger.error(f"Error processing email: {str(e)}")
            return {
                "status": "error",
                "message": str(e)
            }
    
    @router.post("/parse")
    async def parse_email_manual(subject: str, body: str, sender_email: str):
        """Manual email parsing endpoint for testing"""
        try:
            parsed = parser.parse_email(subject, body, sender_email)
            return {
                "status": "success",
                "data": parsed
            }
        except Exception as e:
            logger.error(f"Error: {str(e)}")
            return {"status": "error", "message": str(e)}
    
    return router
