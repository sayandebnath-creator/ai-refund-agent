from app.agent.policy_engine import evaluate_refund


def validate_refund(order):
    return evaluate_refund(order)