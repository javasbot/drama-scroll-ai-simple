CREATE TABLE IF NOT EXISTS posts (
    id TEXT PRIMARY KEY,
    content TEXT NOT NULL,
    emotion TEXT NOT NULL,
    likes INTEGER DEFAULT 0,
    timestamp TIMESTAMP DEFAULT NOW()
);

-- 创建索引
CREATE INDEX IF NOT EXISTS idx_posts_emotion ON posts(emotion);
CREATE INDEX IF NOT EXISTS idx_posts_timestamp ON posts(timestamp);
