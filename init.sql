

CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS posts (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    content TEXT NOT NULL,
    author_id INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (author_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS comments (
    id INT AUTO_INCREMENT PRIMARY KEY,
    post_id INT NOT NULL,
    user_id INT NOT NULL,
    content TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (post_id) REFERENCES posts(id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Insert sample data
INSERT INTO users (username, email, password) VALUES
('john_doe', 'john@example.com', '$2b$10$rKvvJZs5LJhJGvhKQZ6pUeX7P5pYqXjKqZvYQjZvYQjZvYQjZvYQj'),
('jane_smith', 'jane@example.com', '$2b$10$rKvvJZs5LJhJGvhKQZ6pUeX7P5pYqXjKqZvYQjZvYQjZvYQjZvYQj');

INSERT INTO posts (title, content, author_id) VALUES
('First Blog Post', 'This is the content of my first blog post. Welcome to my blog!', 1),
('Node.js Tips', 'Here are some great tips for working with Node.js and Express...', 1),
('Database Design', 'Understanding database relationships and normalization...', 2);