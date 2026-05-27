from app.db.database import get_connection


def get_customer(customer_id):
    conn = get_connection()

    customer = conn.execute(
        "SELECT * FROM customers WHERE id = ?",
        (customer_id,)
    ).fetchone()

    conn.close()

    if customer:
        return dict(customer)

    return None