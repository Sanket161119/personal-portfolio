import os

import httpx
from dotenv import load_dotenv

from app.schemas.contact import ContactRequest

load_dotenv()

def send_contact_email(contact: ContactRequest) -> None:
    api_key = os.getenv("RESEND_API_KEY")
    from_email = os.getenv("CONTACT_FROM_EMAIL")
    to_email = os.getenv("CONTACT_TO_EMAIL")
    
    if not api_key or not from_email or not to_email:
        raise RuntimeError("Contact email configuration is missing.")
    
    response = httpx.post(
        "https://api.resend.com/emails",
        headers={"Authorization": f"Bearer {api_key}"},
        json={
            "from": from_email,
            "to": [to_email],
            "reply_to": str(contact.email),
            "subject": f"Portfolio contact: {contact.category}",
            "text": (
                f"Category: {contact.category}\n"
                f"Name: {contact.name}\n"
                f"Email: {contact.email}\n\n"
                f"Message:\n{contact.message}"
            ),
        },
        timeout=10.0,
    )
    response.raise_for_status()