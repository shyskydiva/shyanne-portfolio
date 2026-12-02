-- Table for contact form messages (used by public/api/contact.php).
-- Run once in GoDaddy cPanel → phpMyAdmin → your database → SQL tab.

CREATE TABLE IF NOT EXISTS messages (
  id         INT UNSIGNED  NOT NULL AUTO_INCREMENT PRIMARY KEY,
  name       VARCHAR(100)  NOT NULL,
  email      VARCHAR(254)  NOT NULL,
  topic      VARCHAR(50)   NOT NULL,
  message    TEXT          NOT NULL,
  created_at TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
