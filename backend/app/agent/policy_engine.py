from datetime import datetime

REFUND_WINDOW_DAYS = 30


def evaluate_refund(order):
    if order["refunded"]:
        return {
            "decision": "DENIED",
            "reason": "This order has already been refunded"
        }

    if order["final_sale"]:
        return {
            "decision": "DENIED",
            "reason": "Final sale items cannot be refunded"
        }

    purchase_date = datetime.strptime(order["purchase_date"], "%Y-%m-%d")
    days_since_purchase = (datetime.now() - purchase_date).days

    if days_since_purchase > REFUND_WINDOW_DAYS:
        return {
            "decision": "DENIED",
            "reason": "Refund window exceeded"
        }

    if order["price"] > 500:
        return {
            "decision": "ESCALATE",
            "reason": "Refund requires manager approval"
        }

    return {
        "decision": "APPROVED",
        "reason": "Refund approved under policy"
    }