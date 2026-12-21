from fastapi import APIRouter, HTTPException
import logging

import httpx

from app.schemas.contact import ContactRequest
from app.services.contact_service import send_contact_email

router = APIRouter(prefix="/api/portfolio", tags=["Contact"])
logger = logging.getLogger(__name__)


@router.post("/contact")
def submit_contact(contact: ContactRequest):
    try:
        send_contact_email(contact)
    except (httpx.HTTPError, RuntimeError) as error:
        logger.exception("Contact email submission failed")
        raise HTTPException(
            status_code=503,
            detail="Unable to send your message. Please try again later.",
        ) from error
    
    return {"status": "success", "message": "Message accepted for delivery."}