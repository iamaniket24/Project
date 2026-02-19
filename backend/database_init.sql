-- E-Learning Platform Database Initialization Script
-- This script creates the database and initializes it with sample data

-- Create Database
CREATE DATABASE IF NOT EXISTS elearning_db;
USE elearning_db;

-- Create Users Table
CREATE TABLE IF NOT EXISTS users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    role ENUM('ADMIN', 'TEACHER', 'STUDENT') NOT NULL,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_email (email),
    INDEX idx_role (role)
);

-- Create Courses Table
CREATE TABLE IF NOT EXISTS courses (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description LONGTEXT NOT NULL,
    teacher_id BIGINT NOT NULL,
    category VARCHAR(100) NOT NULL,
    course_image_url VARCHAR(500),
    course_price DECIMAL(10, 2) DEFAULT 0.00,
    duration_hours INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (teacher_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_teacher (teacher_id),
    INDEX idx_category (category)
);

-- Create Lessons Table
CREATE TABLE IF NOT EXISTS lessons (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description LONGTEXT,
    content LONGTEXT,
    course_id BIGINT NOT NULL,
    video_url VARCHAR(500),
    duration_minutes INT,
    lesson_order INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE,
    INDEX idx_course (course_id)
);

-- Create Course Enrollment Table (Many-to-Many)
CREATE TABLE IF NOT EXISTS course_enrollment (
    course_id BIGINT NOT NULL,
    student_id BIGINT NOT NULL,
    enrolled_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (course_id, student_id),
    FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE,
    FOREIGN KEY (student_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Create Certificates Table
CREATE TABLE IF NOT EXISTS certificates (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    student_id BIGINT NOT NULL,
    course_id BIGINT NOT NULL,
    certificate_number VARCHAR(100) UNIQUE,
    issued_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    completion_percentage INT DEFAULT 100,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (student_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE,
    INDEX idx_student (student_id),
    INDEX idx_course (course_id),
    UNIQUE KEY unique_student_course (student_id, course_id)
);

-- Sample Data: Insert Admin User
INSERT INTO users (email, password, first_name, last_name, role) VALUES
('admin@elearning.com', '$2a$10$7j8K3m5.5G5F5Q5R5S5T5.5j8K3m5.5G5F5Q5R5S5T5', 'Admin', 'User', 'ADMIN');

-- Sample Data: Insert Teacher Users
INSERT INTO users (email, password, first_name, last_name, role) VALUES
('teacher1@elearning.com', '$2a$10$7j8K3m5.5G5F5Q5R5S5T5.5j8K3m5.5G5F5Q5R5S5T5', 'John', 'Teacher', 'TEACHER'),
('teacher2@elearning.com', '$2a$10$7j8K3m5.5G5F5Q5R5S5T5.5j8K3m5.5G5F5Q5R5S5T5', 'Jane', 'Educator', 'TEACHER');

-- Sample Data: Insert Student Users
INSERT INTO users (email, password, first_name, last_name, role) VALUES
('student1@elearning.com', '$2a$10$7j8K3m5.5G5F5Q5R5S5T5.5j8K3m5.5G5F5Q5R5S5T5', 'Alice', 'Student', 'STUDENT'),
('student2@elearning.com', '$2a$10$7j8K3m5.5G5F5Q5R5S5T5.5j8K3m5.5G5F5Q5R5S5T5', 'Bob', 'Learner', 'STUDENT');

-- Sample Data: Insert Courses
INSERT INTO courses (title, description, teacher_id, category, course_price, duration_hours) VALUES
('Web Development Basics', 'Learn HTML, CSS, and JavaScript fundamentals', 1, 'Web Development', 49.99, 30),
('Python for Beginners', 'Start your programming journey with Python', 1, 'Programming', 39.99, 25),
('Advanced React', 'Master React with hooks, context, and advanced patterns', 2, 'Web Development', 59.99, 40),
('Data Science 101', 'Introduction to data science with Python', 2, 'Data Science', 69.99, 35);

-- Sample Data: Insert Lessons
INSERT INTO lessons (title, description, course_id, video_url, duration_minutes, lesson_order) VALUES
('HTML Basics', 'Learn HTML structure and tags', 1, 'https://example.com/html-basics.mp4', 45, 1),
('CSS Styling', 'Master CSS for beautiful designs', 1, 'https://example.com/css-styling.mp4', 50, 2),
('JavaScript Fundamentals', 'JavaScript basics and DOM manipulation', 1, 'https://example.com/js-basics.mp4', 60, 3),
('Python Variables and Data Types', 'Understanding Python basics', 2, 'https://example.com/python-basics.mp4', 40, 1),
('Functions and Modules', 'Writing reusable code in Python', 2, 'https://example.com/functions.mp4', 45, 2);

-- Sample Data: Course Enrollment
INSERT INTO course_enrollment (course_id, student_id) VALUES
(1, 3),
(1, 4),
(2, 3),
(3, 4);

-- Verify data (optional - remove these SELECT statements in production script)
SELECT 'Database initialized successfully!' as status;
SELECT COUNT(*) as user_count FROM users;
SELECT COUNT(*) as course_count FROM courses;
SELECT COUNT(*) as lesson_count FROM lessons;
