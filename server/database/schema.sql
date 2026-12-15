
CREATE TABLE IF NOT EXISTS users(
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  username TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  password_hash TEXT,--TEXT NOT NULL
  created_at TIMESTAMPTZ DEFAULT NOW()
);

INSERT INTO users (
  username,
  email
) values (
  'Justus', 'justusejakhian@gmail.com'
), (
  'Euodia', 'euodiaejakhian@gmail.com'
) ON CONFLICT (email) DO NOTHING;

CREATE TABLE IF NOT EXISTS posts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE SET NULL,
  author_name TEXT NOT NULL,
  title TEXT NOT NULL,
  excerpt TEXT,
  body TEXT NOT NULL,
  category TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
)