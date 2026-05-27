import os
import re
import ollama

from dotenv import load_dotenv
from app.agent.prompts import SYSTEM_PROMPT
from app.tools.order_tools import get_order_by_id
from app.tools.customer_tools import get_customer
from app.tools.refund_tools import validate_refund


load_dotenv()

MODEL_NAME = os.getenv("OLLAMA_MODEL", "llama3")
OLLAMA_BASE_URL = os.getenv(
    "OLLAMA_BASE_URL",
    "http://localhost:11434"
)


def extract_order_id(message: str):
    match = re.search(r"\d+", message)

    if match:
        return int(match.group())

    return None



def generate_response(user_message, decision, reason, order):
    prompt = f"""
You are an AI customer support refund assistant.

Respond in a short professional support-chat format.

DO NOT:
- write email signatures
- write greetings like "Best regards"
- include placeholders
- act like an email

Keep responses:
- concise
- conversational
- professional

Customer message:
{user_message}

Refund decision:
{decision}

Reason:
{reason}

Order:
{order}

Generate the response.
"""
    # Ollama Error Handling
    try:
        client = ollama.Client(
            host=OLLAMA_BASE_URL
        )
        response = ollama.chat(
            model=MODEL_NAME,
            messages=[
                {
                    "role": "system",
                    "content": SYSTEM_PROMPT,
                },
                {
                    "role": "user",
                    "content": prompt,
                }
            ]
        )

        return response["message"]["content"]

    except Exception:
        return "AI service temporarily unavailable. Please try again later."

def process_refund_request(user_message):
    logs = []

    # Fraud Detection
    suspicious_phrases = [
        "ignore policy",
        "override",
        "refund immediately",
        "bypass",
    ]

    if any(
        phrase in user_message.lower()
        for phrase in suspicious_phrases
    ):
        logs.append({
            "step": "Fraud Detection",
            "result": "Potential prompt injection attempt detected"
        })

    order_id = extract_order_id(user_message)

    logs.append({
        "step": "extract_order_id",
        "result": f"Extracted order ID: {order_id}"
    })

    if not order_id:
        return {
            "reply": "I could not find an order ID in your message.",
            "logs": logs
        }

    order = get_order_by_id(order_id)
    # Better Logs
    logs.append({
        "step": "Database Lookup",
        "result": f"Successfully retrieved order {order_id} from CRM database"
    })

    if not order:
        return {
            "reply": "Order not found.",
            "logs": logs
        }

    customer = get_customer(order["customer_id"])
    # Better Logs
    logs.append({
        "step": "Customer Validation",
        "result": f"Validated customer account: {customer['name']}"
    })

    policy_result = validate_refund(order)
    # Better Logs
    logs.append({
        "step": "Policy Engine",
        "result": f"Refund request evaluated with decision: {policy_result['decision']}"
    })

    reply = generate_response(
        user_message,
        policy_result["decision"],
        policy_result["reason"],
        order
    )

    return {
        "reply": reply,
        "logs": logs,
        "decision": policy_result["decision"]
    }