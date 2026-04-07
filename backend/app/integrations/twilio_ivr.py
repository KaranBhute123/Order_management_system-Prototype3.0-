"""
Twilio IVR Integration for Phone-Based Order Capture
Handles incoming calls and VoiceXML responses
"""

from fastapi import APIRouter, Request
from pydantic import BaseModel
import os
import logging

# Optional Twilio imports
try:
    from twilio.rest import Client
    from twilio.twiml.voice_response import VoiceResponse
    TWILIO_AVAILABLE = True
except ImportError:
    Client = None
    VoiceResponse = None
    TWILIO_AVAILABLE = False

logger = logging.getLogger(__name__)

# Initialize Twilio Client (credentials from .env)
TWILIO_ACCOUNT_SID = os.getenv("TWILIO_ACCOUNT_SID", "")
TWILIO_AUTH_TOKEN = os.getenv("TWILIO_AUTH_TOKEN", "")
TWILIO_PHONE_NUMBER = os.getenv("TWILIO_PHONE_NUMBER", "")

if TWILIO_AVAILABLE and TWILIO_ACCOUNT_SID and TWILIO_AUTH_TOKEN:
    twilio_client = Client(TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN)
else:
    twilio_client = None

router = APIRouter(prefix="/api/v1/voice", tags=["Voice/IVR"])


class CallMessage(BaseModel):
    """Model for call interaction"""
    phone_number: str
    message: str
    call_sid: str


@router.post("/incoming-call")
async def incoming_call(request: Request):
    """
    Handle incoming phone calls
    Returns VoiceXML menu
    """
    try:
        response = VoiceResponse()

        # Greeting message
        response.say(
            "Welcome to Baron Kitchen Order Line. " +
            "Press 1 to place a new order. " +
            "Press 2 to check order status. " +
            "Press 3 to speak with customer support.",
            voice="alice"
        )

        # Gather DTMF input (button presses)
        response.gather(
            num_digits=1,
            action="/api/v1/voice/menu-select",
            method="POST",
            timeout=5
        )

        # If no input, repeat
        response.redirect("/api/v1/voice/incoming-call")

        return {"application/xml": response}
    except Exception as e:
        logger.error(f"Error in incoming call: {str(e)}")
        response = VoiceResponse()
        response.say("An error occurred. Please call back later.", voice="alice")
        return {"application/xml": response}


@router.post("/menu-select")
async def menu_select(request: Request):
    """Handle menu selection"""
    try:
        form_data = await request.form()
        digit = form_data.get("Digits", "")

        response = VoiceResponse()

        if digit == "1":
            # New order - start voice recording
            response.say(
                "Please speak your order clearly. " +
                "Tell us the items, quantity, and delivery address. " +
                "Start speaking after the beep.",
                voice="alice"
            )
            response.record(
                action="/api/v1/voice/process-order",
                method="POST",
                max_length=120,
                finish_on_key=""
            )

        elif digit == "2":
            # Check order status
            response.say(
                "Please enter your order number followed by the pound key.",
                voice="alice"
            )
            response.gather(
                num_digits=6,
                action="/api/v1/voice/check-status",
                method="POST",
                finish_on_key="#"
            )

        elif digit == "3":
            # Customer support
            response.say(
                "Connecting you to customer support. Please hold.",
                voice="alice"
            )
            response.dial(os.getenv("SUPPORT_PHONE_NUMBER", "+911234567890"))

        else:
            response.say("Invalid selection. Please try again.", voice="alice")
            response.redirect("/api/v1/voice/incoming-call")

        return {"application/xml": response}
    except Exception as e:
        logger.error(f"Error in menu select: {str(e)}")
        response = VoiceResponse()
        response.say("An error occurred.", voice="alice")
        return {"application/xml": response}


@router.post("/process-order")
async def process_order(request: Request):
    """
    Process voice recording of order
    This would trigger Speech-to-Text and NLP parsing
    """
    try:
        form_data = await request.form()
        recording_sid = form_data.get("RecordingSid")
        call_sid = form_data.get("CallSid")
        phone_number = form_data.get("From")

        logger.info(f"Processing order for {phone_number}, Recording: {recording_sid}")

        response = VoiceResponse()

        # Confirmation message
        response.say(
            "Thank you! Your order has been received and is being processed. " +
            "You will receive an SMS confirmation shortly. " +
            "Your order reference will be shared via SMS. " +
            "Thank you for using Baron Kitchen!",
            voice="alice"
        )
        response.hangup()

        # TODO: Trigger Speech-to-Text conversion
        # TODO: Send recording to NLP Order Parser
        # TODO: Create order from parsed data
        # TODO: Send SMS confirmation with order details

        return {"application/xml": response}

    except Exception as e:
        logger.error(f"Error processing order: {str(e)}")
        response = VoiceResponse()
        response.say("An error occurred while processing your order.", voice="alice")
        response.hangup()
        return {"application/xml": response}


@router.post("/check-status")
async def check_status(request: Request):
    """Check order status via phone"""
    try:
        form_data = await request.form()
        order_id = form_data.get("Digits", "")

        response = VoiceResponse()

        # TODO: Look up order from database
        # For now, placeholder response
        response.say(
            f"Your order {order_id} is being prepared. " +
            "Estimated delivery time is 45 minutes. " +
            "Thank you!",
            voice="alice"
        )
        response.hangup()

        return {"application/xml": response}

    except Exception as e:
        logger.error(f"Error checking status: {str(e)}")
        response = VoiceResponse()
        response.say("An error occurred.", voice="alice")
        return {"application/xml": response}


@router.post("/initiate-call")
async def initiate_outbound_call(phone_number: str, message: str):
    """
    Initiate outbound call (for confirmations, alerts)
    """
    if not twilio_client:
        return {"error": "Twilio not configured"}

    try:
        call = twilio_client.calls.create(
            to=phone_number,
            from_=TWILIO_PHONE_NUMBER,
            url="https://your-domain.com/api/v1/voice/outbound-ivr"
        )
        logger.info(f"Initiated call to {phone_number}, SID: {call.sid}")
        return {"success": True, "call_sid": call.sid}
    except Exception as e:
        logger.error(f"Error initiating call: {str(e)}")
        return {"error": str(e)}


@router.post("/send-sms")
async def send_sms(phone_number: str, message: str):
    """Send SMS confirmation"""
    if not twilio_client:
        return {"error": "Twilio not configured"}

    try:
        sms = twilio_client.messages.create(
            body=message,
            from_=TWILIO_PHONE_NUMBER,
            to=phone_number
        )
        logger.info(f"SMS sent to {phone_number}, SID: {sms.sid}")
        return {"success": True, "message_sid": sms.sid}
    except Exception as e:
        logger.error(f"Error sending SMS: {str(e)}")
        return {"error": str(e)}
