-- ==============================
-- 001_sqlite_schema.sql
-- ==============================

-- products
CREATE TABLE IF NOT EXISTS products (
  id          TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
  title       TEXT NOT NULL,
  description TEXT NOT NULL,
  image_url   TEXT,                 -- например: '/uploads/tax-ai.jpg' или полный URL
  category    TEXT,
  order_index INTEGER NOT NULL DEFAULT 0,
  is_active   INTEGER NOT NULL DEFAULT 1,
  created_at  TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
  updated_at  TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
);

CREATE INDEX IF NOT EXISTS idx_products_active   ON products(is_active);
CREATE INDEX IF NOT EXISTS idx_products_order    ON products(order_index);
CREATE INDEX IF NOT EXISTS idx_products_category ON products(category);
CREATE UNIQUE INDEX IF NOT EXISTS ux_products_title ON products(title);

CREATE TRIGGER IF NOT EXISTS trg_products_updated_at
AFTER UPDATE ON products
FOR EACH ROW BEGIN
  UPDATE products
     SET updated_at = (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
   WHERE id = OLD.id;
END;

-- team_members
CREATE TABLE IF NOT EXISTS team_members (
  id          TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
  full_name   TEXT NOT NULL,
  job_title   TEXT NOT NULL,
  bio         TEXT,
  image_url   TEXT,
  linkedin_url TEXT,
  twitter_url  TEXT,
  website_url  TEXT,
  order_index INTEGER NOT NULL DEFAULT 0,
  is_active   INTEGER NOT NULL DEFAULT 1,
  created_at  TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
  updated_at  TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
);

CREATE INDEX IF NOT EXISTS idx_team_active ON team_members(is_active);
CREATE INDEX IF NOT EXISTS idx_team_order  ON team_members(order_index);

CREATE TRIGGER IF NOT EXISTS trg_team_updated_at
AFTER UPDATE ON team_members
FOR EACH ROW BEGIN
  UPDATE team_members
     SET updated_at = (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
   WHERE id = OLD.id;
END;

-- partners
CREATE TABLE IF NOT EXISTS partners (
  id          TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
  name        TEXT NOT NULL,
  logo_url    TEXT,
  website_url TEXT,
  order_index INTEGER NOT NULL DEFAULT 0,
  is_active   INTEGER NOT NULL DEFAULT 1,
  created_at  TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
  updated_at  TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
);

CREATE INDEX IF NOT EXISTS idx_partners_active ON partners(is_active);
CREATE INDEX IF NOT EXISTS idx_partners_order  ON partners(order_index);

CREATE TRIGGER IF NOT EXISTS trg_partners_updated_at
AFTER UPDATE ON partners
FOR EACH ROW BEGIN
  UPDATE partners
     SET updated_at = (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
   WHERE id = OLD.id;
END;

-- ==============================
-- SEED DATA
-- ==============================

-- чистим потенциальные дубли, чтобы миграция была идемпотентной
DELETE FROM products
 WHERE title IN (
   'Tax AI','Customs AI','Banking AI','Compliance AI',
   'Automated Insight Extraction','Automated Web Scraping Tool',
   'Causal & Network Analysis','Data Cleansing'
 );

-- === Our Products (TOP-4; порядок 1..4 строго под твой фронт) ===
INSERT INTO products (id, title, description, category, order_index, image_url, is_active) VALUES
('tax-ai',
 'Tax AI',
 'Simplifies and automates tax data analysis, helping organizations uncover insights, ensure accuracy, and stay compliant with evolving tax regulations.',
 'Tax AI', 1,
 '/uploads/tax-ai.svg', 1),

('customs-ai',
 'Customs AI',
 'Optimizes trade and customs operations by analyzing vast regulatory data, detecting anomalies, and streamlining compliance processes for international transactions.',
 'Customs AI', 2,
 '/uploads/customs-ai.svg', 1),

('banking-ai',
 'Banking AI',
 'Provides financial institutions with intelligent tools for fraud detection, risk assessment, customer insights, and regulatory compliance.',
 'Banking AI', 3,
 '/uploads/banking-ai.svg', 1),

('compliance-ai',
 'Compliance AI',
 'Automates monitoring & reporting across regulatory frameworks, reducing manual effort and ensuring organizations meet global compliance standards with confidence.',
 'Compliance AI', 4,
 '/uploads/compliance-ai.svg', 1);

-- === Data Augmentation Suite (порядок 10+; фронт фильтрует по "data augmentation") ===
INSERT INTO products (id, title, description, category, order_index, image_url, is_active) VALUES
('da-insight',
 'Automated Insight Extraction',
 'Leverages AI and statistical models to transform raw data into meaningful insights, highlighting patterns, correlations, and opportunities that drive informed decision-making.',
 'Data Augmentation Suite', 10,
 '/uploads/insight.svg', 1),

('da-scrape',
 'Automated Web Scraping Tool',
 'Enables large-scale, real-time extraction of structured data from websites, with built-in cleaning and integration to ensure accuracy and seamless use in analytics workflows.',
 'Data Augmentation Suite', 20,
 '/uploads/scrape.svg', 1),

('da-causal',
 'Causal & Network Analysis',
 'Goes beyond correlations by uncovering cause-and-effect relationships and mapping networks of interactions, helping explain system dynamics and predict potential outcomes.',
 'Data Augmentation Suite', 30,
 '/uploads/causal.svg', 1),

('da-clean',
 'Data Cleansing',
 'Extracts meaning and key parameters from unstructured text, enabling deeper understanding and analysis of language data.',
 'Data Augmentation Suite', 40,
 '/uploads/cleaning.svg', 1);

-- === Team (как у тебя; можно менять изображения на локальные при желании) ===
DELETE FROM team_members WHERE full_name IN
('John Anderson','Michael Chen','Sarah Williams','Maya Johnson','Yuki Tanaka','Amara Davis');

INSERT INTO team_members (full_name, job_title, bio, order_index, image_url, is_active) VALUES
('John Anderson','Chief Technology Officer','Lorem ipsum...',1,'/uploads/team-john.jpg',1),
('Michael Chen','AI Research Lead','Lorem ipsum...',2,'/uploads/team-michael.jpg',1),
('Sarah Williams','Product Manager','Lorem ipsum...',3,'/uploads/team-sarah.jpg',1),
('Maya Johnson','Data Scientist','Lorem ipsum...',4,'/uploads/team-maya.jpg',1),
('Yuki Tanaka','Senior Engineer','Lorem ipsum...',5,'/uploads/team-yuki.jpg',1),
('Amara Davis','UX Designer','Lorem ipsum...',6,'/uploads/team-amara.jpg',1);

