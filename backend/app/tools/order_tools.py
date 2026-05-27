from app.db.database import get_connection


def get_order_by_id(order_id):
    conn = get_connection()

    order = conn.execute(
        "SELECT * FROM orders WHERE id = ?",
        (order_id,)
    ).fetchone()

    conn.close()

    if order:
        return dict(order)

    return None