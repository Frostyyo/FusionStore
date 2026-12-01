-- Apply this migration once after 0002_customer_accounts.sql.
ALTER TABLE orders ADD COLUMN payment_method TEXT NOT NULL DEFAULT 'Cash on Delivery';
ALTER TABLE orders ADD COLUMN payment_proof_json TEXT NOT NULL DEFAULT '[]';
ALTER TABLE orders ADD COLUMN payment_proof_count INTEGER NOT NULL DEFAULT 0;
