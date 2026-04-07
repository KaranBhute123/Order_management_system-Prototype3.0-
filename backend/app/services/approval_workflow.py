"""
Advanced Approval Workflows
Handles multi-level approvals, credit checks, and delivery slot confirmations
"""

from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from datetime import datetime
from typing import Optional, List
import logging
from enum import Enum

logger = logging.getLogger(__name__)

router = APIRouter(prefix="/api/v1/approvals", tags=["Approvals"])


class ApprovalStatus(str, Enum):
    PENDING = "pending"
    APPROVED = "approved"
    REJECTED = "rejected"
    HELD = "held"


class ApprovalRequest(BaseModel):
    order_id: str
    customer_id: str
    amount: float
    reason: str  # "credit_limit_exceeded", "large_order", "new_customer", etc.
    priority: str = "normal"


class ApprovalResponse(BaseModel):
    approver_id: str
    status: ApprovalStatus
    comments: Optional[str]
    approved_at: datetime


class CreditLimitChecker:
    """Check customer credit limits"""
    
    def __init__(self):
        self.default_credit_limit = 50000  # ₹50K
        self.high_value_threshold = 50000  # Orders above this need approval
        self.new_customer_threshold = 5000  # New customers limited to ₹5K
    
    async def check_credit_limit(self, customer_id: str, order_amount: float) -> dict:
        """
        Check if order exceeds customer credit limit
        
        Returns:
        {
            "status": "approved" | "held" | "pending_approval",
            "available_credit": float,
            "reason": str
        }
        """
        try:
            # TODO: Fetch customer from DB
            # For now, mock logic
            customer = {
                "credit_limit": 100000,
                "used_credit": 45000,
                "customer_since": "2024-01-01",
                "payment_status": "good"
            }
            
            # Calculate available credit
            available_credit = customer["credit_limit"] - customer["used_credit"]
            
            # Check if new customer
            days_as_customer = (datetime.now() - datetime.fromisoformat(customer["customer_since"])).days
            is_new_customer = days_as_customer < 30
            
            # Determine if approval needed
            if order_amount > available_credit:
                return {
                    "status": "held",
                    "available_credit": available_credit,
                    "reason": "Insufficient credit limit",
                    "requires_approval": True,
                    "approval_type": "credit_limit"
                }
            
            if is_new_customer and order_amount > self.new_customer_threshold:
                return {
                    "status": "pending_approval",
                    "available_credit": available_credit,
                    "reason": "New customer high-value order",
                    "requires_approval": True,
                    "approval_type": "new_customer"
                }
            
            if order_amount > self.high_value_threshold:
                return {
                    "status": "pending_approval",
                    "available_credit": available_credit,
                    "reason": "High-value order requires approval",
                    "requires_approval": True,
                    "approval_type": "high_value"
                }
            
            # Payment status check
            if customer["payment_status"] == "bad" and order_amount > 10000:
                return {
                    "status": "held",
                    "available_credit": available_credit,
                    "reason": "Customer has outstanding payments",
                    "requires_approval": True,
                    "approval_type": "payment_issue"
                }
            
            return {
                "status": "approved",
                "available_credit": available_credit,
                "reason": "Order within limits",
                "requires_approval": False
            }
            
        except Exception as e:
            logger.error(f"Error checking credit: {str(e)}")
            return {
                "status": "error",
                "reason": str(e),
                "requires_approval": True
            }


class ApprovalWorkflow:
    """Multi-level approval system"""
    
    def __init__(self):
        self.credit_checker = CreditLimitChecker()
        # TODO: These should come from database
        self.approval_levels = {
            "credit_limit": ["manager", "director"],
            "high_value": ["manager"],
            "new_customer": ["supervisor"],
            "payment_issue": ["finance_head", "director"]
        }
    
    async def initiate_approval_workflow(self, approval_request: ApprovalRequest) -> dict:
        """
        Initiate multi-level approval workflow
        """
        try:
            # Check credit limit
            credit_check = await self.credit_checker.check_credit_limit(
                approval_request.customer_id,
                approval_request.amount
            )
            
            if not credit_check["requires_approval"]:
                return {
                    "approval_id": f"APM-{approval_request.order_id}",
                    "status": "auto_approved",
                    "reason": credit_check["reason"]
                }
            
            # Get approval levels
            approval_type = credit_check.get("approval_type", "high_value")
            required_approvers = self.approval_levels.get(approval_type, ["manager"])
            
            # Create approval record
            approval_id = f"APM-{approval_request.order_id}"
            
            logger.info(f"Initiated approval workflow: {approval_id}, Level: {approval_type}")
            
            return {
                "approval_id": approval_id,
                "status": "pending_approval",
                "approval_type": approval_type,
                "required_approvers": required_approvers,
                "order_amount": approval_request.amount,
                "reason": credit_check["reason"],
                "created_at": datetime.now().isoformat()
            }
            
        except Exception as e:
            logger.error(f"Error initiating approval: {str(e)}")
            raise HTTPException(status_code=500, detail=str(e))
    
    async def get_pending_approvals(self, approver_id: str) -> List[dict]:
        """Get pending approvals for specific approver"""
        try:
            # TODO: Query database for pending approvals
            pending = [
                {
                    "approval_id": "APM-001",
                    "order_id": "ORD-123",
                    "customer": "Acme Corp",
                    "amount": 75000,
                    "reason": "Exceeds credit limit",
                    "created_at": "2026-04-07T10:30:00"
                }
            ]
            return pending
        except Exception as e:
            logger.error(f"Error fetching approvals: {str(e)}")
            return []
    
    async def approve_order(self, approval_id: str, approver_id: str, comments: str = "") -> dict:
        """Approve an order"""
        try:
            # TODO: Update approval status in database
            logger.info(f"Order {approval_id} approved by {approver_id}")
            
            return {
                "approval_id": approval_id,
                "status": "approved",
                "approved_by": approver_id,
                "approved_at": datetime.now().isoformat(),
                "comments": comments
            }
        except Exception as e:
            logger.error(f"Error approving: {str(e)}")
            raise HTTPException(status_code=500, detail=str(e))
    
    async def reject_order(self, approval_id: str, approver_id: str, reason: str) -> dict:
        """Reject an order"""
        try:
            # TODO: Update approval status and notify customer
            logger.info(f"Order {approval_id} rejected by {approver_id}")
            
            return {
                "approval_id": approval_id,
                "status": "rejected",
                "rejected_by": approver_id,
                "rejected_at": datetime.now().isoformat(),
                "reason": reason
            }
        except Exception as e:
            logger.error(f"Error rejecting: {str(e)}")
            raise HTTPException(status_code=500, detail=str(e))


# API Endpoints
workflow = ApprovalWorkflow()


@router.post("/initiate")
async def initiate_approval(request: ApprovalRequest):
    """Initiate approval workflow for an order"""
    return await workflow.initiate_approval_workflow(request)


@router.get("/pending/{approver_id}")
async def get_pending(approver_id: str):
    """Get pending approvals for an approver"""
    return await workflow.get_pending_approvals(approver_id)


@router.post("/approve/{approval_id}")
async def approve(approval_id: str, approver_id: str, comments: str = ""):
    """Approve an order"""
    return await workflow.approve_order(approval_id, approver_id, comments)


@router.post("/reject/{approval_id}")
async def reject(approval_id: str, approver_id: str, reason: str):
    """Reject an order"""
    return await workflow.reject_order(approval_id, approver_id, reason)


@router.get("/credit-check/{customer_id}/{amount}")
async def check_credit(customer_id: str, amount: float):
    """Check credit limit for customer"""
    checker = CreditLimitChecker()
    result = await checker.check_credit_limit(customer_id, amount)
    return result
