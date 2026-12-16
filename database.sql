-- Run this in phpMyAdmin (SQL tab) with Apache + MySQL started in XAMPP
CREATE DATABASE IF NOT EXISTS recipe_finder;
USE recipe_finder;

CREATE TABLE IF NOT EXISTS feedback (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL,
  category VARCHAR(50) NOT NULL,
  rating INT NOT NULL,
  comment TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- New user used by feedback.php
CREATE USER IF NOT EXISTS 'recipe_user'@'localhost' IDENTIFIED BY 'recipe123';
GRANT ALL PRIVILEGES ON recipe_finder.* TO 'recipe_user'@'localhost';
FLUSH PRIVILEGES;
