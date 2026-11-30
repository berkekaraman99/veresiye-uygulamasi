const createTableCustomers = `
CREATE TABLE IF NOT EXISTS customers (
  customer_id varchar(255) NOT NULL,
  customer_name varchar(255) NOT NULL,
  customer_address varchar(255) DEFAULT NULL,
  created_at DATETIME DEFAULT NULL,
  updated_at DATETIME DEFAULT NULL,
  is_deleted tinyint unsigned NOT NULL DEFAULT '0',
  phone_number varchar(45) DEFAULT NULL,
  PRIMARY KEY (customer_id),
  UNIQUE KEY customer_id_UNIQUE (customer_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
`;

const createTableReceipts = `
CREATE TABLE IF NOT EXISTS receipts (
  receipt_id varchar(255) NOT NULL,
  customer_id varchar(255) NOT NULL,
  description varchar(1024) NOT NULL,
  price DECIMAL(12,2) unsigned NOT NULL,
  receipt_type tinyint unsigned NOT NULL,
  created_at DATETIME DEFAULT NULL,
  updated_at DATETIME DEFAULT NULL,
  is_deleted tinyint unsigned NOT NULL DEFAULT '0',
  PRIMARY KEY (receipt_id),
  UNIQUE KEY receipt_id_UNIQUE (receipt_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
`;

const createCustomerIndex =
  "CREATE INDEX IF NOT EXISTS idx_customers_active_name ON customers (is_deleted, customer_name);";
const createReceiptIndexOne =
  "CREATE INDEX IF NOT EXISTS idx_receipts_customer ON receipts (customer_id, is_deleted, created_at);";
const createReceiptIndexTwo =
  "CREATE INDEX IF NOT EXISTS idx_receipts_active_date ON receipts (is_deleted, created_at);";

export {
  createTableCustomers,
  createTableReceipts,
  createCustomerIndex,
  createReceiptIndexOne,
  createReceiptIndexTwo,
};
