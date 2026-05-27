import sqlite3
import random
from faker import Faker
from datetime import datetime, timedelta

fake = Faker()

conn = sqlite3.connect("refunds.db")
cur = conn.cursor()

# -----------------------------
# CREATE TABLES
# -----------------------------

with open("app/db/schema.sql", "r") as f:
    cur.executescript(f.read())

# -----------------------------
# CLEAR OLD DATA
# -----------------------------

cur.execute("DELETE FROM customers")
cur.execute("DELETE FROM orders")

# -----------------------------
# GENERATE CUSTOMERS
# -----------------------------

customers = []

for customer_id in range(1, 16):
    customers.append(
        (
            customer_id,
            fake.name(),
            fake.email(),
            random.choice([True, False]),
        )
    )

cur.executemany(
    "INSERT INTO customers VALUES (?, ?, ?, ?)",
    customers
)

# -----------------------------
# PRODUCT CATALOG
# -----------------------------

products = [
    ("Gaming Laptop", 899.99),
    ("Wireless Mouse", 49.99),
    ("Mechanical Keyboard", 129.99),
    ("4K Monitor", 649.99),
    ("USB Cable", 12.99),
    ("Office Chair", 299.99),
    ("Graphics Card", 799.99),
    ("Noise Cancelling Headphones", 249.99),
    ("External SSD", 159.99),
    ("Webcam", 89.99),
    ("Digital Subscription", 199.99),
    ("Smartphone", 999.99),
]

# -----------------------------
# GENERATE ORDERS
# -----------------------------

orders = []

for order_id in range(101, 151):
    customer_id = random.randint(1, 15)

    item_name, price = random.choice(products)

    final_sale = random.choice([True, False])

    refunded = random.choice(
        [False, False, False, True]
    )

    days_ago = random.randint(1, 90)

    purchase_date = (
        datetime.now() - timedelta(days=days_ago)
    ).strftime("%Y-%m-%d")

    orders.append(
        (
            order_id,
            customer_id,
            item_name,
            price,
            final_sale,
            purchase_date,
            refunded,
        )
    )

# -----------------------------
# MANUAL EDGE CASES
# -----------------------------

orders.extend([
    (
        999,
        1,
        "Enterprise Laptop",
        1500.00,
        True,
        "2026-04-01",
        False,
    ),
    (
        1000,
        2,
        "VIP Smartphone",
        1200.00,
        False,
        "2026-05-20",
        False,
    ),
    (
        1001,
        3,
        "Digital Subscription",
        299.00,
        False,
        "2026-01-01",
        False,
    ),
    (
        1002,
        4,
        "Gaming Mouse",
        79.99,
        False,
        "2026-05-15",
        True,
    ),
])

cur.executemany(
    """
    INSERT INTO orders
    VALUES (?, ?, ?, ?, ?, ?, ?)
    """,
    orders
)

conn.commit()
conn.close()

print("Database seeded successfully with synthetic data")