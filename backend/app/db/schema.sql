CREATE TABLE IF NOT EXISTS customers (
    id INTEGER PRIMARY KEY,
    name TEXT,
    email TEXT,
    vip_status BOOLEAN
);

CREATE TABLE IF NOT EXISTS orders (
    id INTEGER PRIMARY KEY,
    customer_id INTEGER,
    item_name TEXT,
    price REAL,
    final_sale BOOLEAN,
    purchase_date TEXT,
    refunded BOOLEAN,
    FOREIGN KEY(customer_id) REFERENCES customers(id)
);