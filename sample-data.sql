-- =====================================================
-- CBT Database Sample Data
-- Insert Sample Data for Testing
-- =====================================================
-- Run this AFTER running schema.sql
-- This file contains sample data to test the database
-- =====================================================

-- ─────────────────────────────────────────────────────
-- Sample Users
-- ─────────────────────────────────────────────────────
use nits_cbt;

INSERT INTO `users` (`full_name`, `email`, `password`, `role`) VALUES
('Admin User', 'admin@nits.com', 'Admin@123', 'admin'),
('Super Admin', 'superadmin@nits.com', 'Admin@123', 'super admin'),
('John Doe', 'john@example.com', 'hashed_password_3', 'student'),
('Jane Smith', 'jane@example.com', 'hashed_password_4', 'student'),
('Bob Johnson', 'bob@example.com', 'hashed_password_5', 'student'),
('Alice Williams', 'alice@example.com', 'hashed_password_6', 'student'),
('Charlie Brown', 'charlie@example.com', 'hashed_password_7', 'student');

-- ─────────────────────────────────────────────────────
-- Sample Categories
-- ─────────────────────────────────────────────────────
INSERT INTO `categories` (`name`, `description`, `created_by`) VALUES
('Mathematics', 'Basic and Advanced Mathematics', 1),
('Science', 'Physics, Chemistry, and Biology', 1),
('English', 'English Language and Literature', 1),
('History', 'World and National History', 1),
('Computer Science', 'Programming and IT Fundamentals', 1);

-- ─────────────────────────────────────────────────────
-- Sample Exams
-- ─────────────────────────────────────────────────────
INSERT INTO `exams` 
(`category_id`, `title`, `description`, `subject`, `duration`, `total_marks`, `passing_marks`, `status`, `is_active`, `created_by`, `start_time`, `end_time`, `allowed_attempts`) 
VALUES
(1, 'Math Basics Exam', 'Test your basic mathematics knowledge', 'Mathematics', 60, 100, 40, 'published', 1, 1, NOW(), DATE_ADD(NOW(), INTERVAL 30 DAY), 2),
(1, 'Advanced Algebra', 'Advanced algebra concepts and problem solving', 'Algebra', 90, 150, 60, 'published', 1, 1, NOW(), DATE_ADD(NOW(), INTERVAL 30 DAY), 3),
(2, 'Physics Fundamentals', 'Basic physics concepts', 'Physics', 75, 100, 50, 'published', 1, 1, NOW(), DATE_ADD(NOW(), INTERVAL 30 DAY), 2),
(3, 'English Grammar Test', 'Test your English grammar skills', 'English', 45, 75, 30, 'draft', 1, 1, NULL, NULL, 1),
(2, 'Chemistry Quiz', 'Organic and Inorganic Chemistry', 'Chemistry', 60, 80, 32, 'published', 1, 1, NOW(), DATE_ADD(NOW(), INTERVAL 14 DAY), 1);

-- ─────────────────────────────────────────────────────
-- Sample Questions
-- ─────────────────────────────────────────────────────
INSERT INTO `questions` 
(`exam_id`, `title`, `type`, `difficulty_level`, `marks`, `negative_marks`, `explanation`, `order_index`) 
VALUES
(1, 'What is 2 + 2?', 'single_correct', 'easy', 1, 0, 'Simple addition', 1),
(1, 'What is 15 * 3?', 'single_correct', 'easy', 1, -0.25, 'Basic multiplication', 2),
(1, 'Solve: x + 5 = 12', 'single_correct', 'easy', 2, -0.5, 'Simple linear equation. x = 7', 3),
(1, 'What is 144 / 12?', 'single_correct', 'medium', 2, -0.5, 'Division problem', 4),
(2, 'Expand (x + 2)(x - 2)', 'single_correct', 'medium', 3, -0.75, 'Difference of squares: x² - 4', 1),
(2, 'Solve: 2x² + 3x - 2 = 0', 'single_correct', 'hard', 3, -0.75, 'Quadratic equation', 2),
(3, 'What is the SI unit of force?', 'single_correct', 'easy', 1, -0.25, 'Newton (N)', 1),
(3, 'Define velocity', 'single_correct', 'medium', 2, -0.5, 'Rate of change of displacement', 2),
(4, 'Choose the correct sentence', 'single_correct', 'easy', 1, -0.25, 'Grammar and sentence structure', 1),
(5, 'What is the chemical symbol for Gold?', 'single_correct', 'easy', 1, 0, 'Au is the symbol for Gold', 1);

-- ─────────────────────────────────────────────────────
-- Sample Question Options
-- ─────────────────────────────────────────────────────
INSERT INTO `question_options` 
(`question_id`, `option_text`, `is_correct`, `order_index`) 
VALUES
-- Question 1 options
(1, '4', 1, 1),
(1, '2', 0, 2),
(1, '6', 0, 3),
(1, '5', 0, 4),

-- Question 2 options
(2, '45', 1, 1),
(2, '18', 0, 2),
(2, '50', 0, 3),
(2, '30', 0, 4),

-- Question 3 options
(3, '7', 1, 1),
(3, '12', 0, 2),
(3, '17', 0, 3),
(3, '-7', 0, 4),

-- Question 4 options
(4, '12', 1, 1),
(4, '144', 0, 2),
(4, '24', 0, 3),
(4, '10', 0, 4),

-- Question 5 options
(5, 'x² - 4', 1, 1),
(5, 'x² + 4', 0, 2),
(5, '2x - 2', 0, 3),
(5, 'x² - 2', 0, 4),

-- Question 6 options
(6, 'x = 1/2, x = -2', 1, 1),
(6, 'x = 2, x = -1/2', 0, 2),
(6, 'x = -1/2, x = 2', 0, 3),
(6, 'x = 1, x = -2', 0, 4),

-- Question 7 options
(7, 'Newton', 1, 1),
(7, 'Pascal', 0, 2),
(7, 'Joule', 0, 3),
(7, 'Watt', 0, 4),

-- Question 8 options
(8, 'Rate of change of displacement', 1, 1),
(8, 'Rate of change of speed', 0, 2),
(8, 'Distance covered per unit time', 0, 3),
(8, 'Acceleration times mass', 0, 4),

-- Question 9 options
(9, 'She go to school', 0, 1),
(9, 'She goes to school', 1, 2),
(9, 'She going to school', 0, 3),
(9, 'She went school', 0, 4),

-- Question 10 options
(10, 'Au', 1, 1),
(10, 'Gd', 0, 2),
(10, 'Ag', 0, 3),
(10, 'Go', 0, 4);

-- ─────────────────────────────────────────────────────
-- Sample Exam Questions (Link Questions to Exams)
-- ─────────────────────────────────────────────────────
INSERT INTO `exam_questions` (`exam_id`, `question_id`, `display_order`) VALUES
(1, 1, 1),
(1, 2, 2),
(1, 3, 3),
(1, 4, 4),
(2, 5, 1),
(2, 6, 2),
(3, 7, 1),
(3, 8, 2),
(4, 9, 1),
(5, 10, 1);

-- ─────────────────────────────────────────────────────
-- Sample Exam Enrollments
-- ─────────────────────────────────────────────────────
INSERT INTO `exam_enrollments` (`user_id`, `exam_id`, `enrolled_by`) VALUES
(3, 1, 1),
(4, 1, 1),
(5, 1, 1),
(6, 1, 1),
(3, 2, 1),
(4, 2, 1),
(3, 3, 1),
(5, 3, 1),
(6, 3, 1),
(7, 3, 1),
(4, 5, 1),
(5, 5, 1);

-- ─────────────────────────────────────────────────────
-- Sample Exam Attempts (Student taking exams)
-- ─────────────────────────────────────────────────────
INSERT INTO `exam_attempts` 
(`user_id`, `exam_id`, `attempt_number`, `started_at`, `submitted_at`, `time_taken_sec`, `status`, `ip_address`) 
VALUES
(3, 1, 1, DATE_SUB(NOW(), INTERVAL 2 DAY), DATE_SUB(NOW(), INTERVAL 2 DAY) + INTERVAL 45 MINUTE, 2700, 'submitted', '192.168.1.100'),
(4, 1, 1, DATE_SUB(NOW(), INTERVAL 1 DAY), DATE_SUB(NOW(), INTERVAL 1 DAY) + INTERVAL 50 MINUTE, 3000, 'submitted', '192.168.1.101'),
(3, 2, 1, NOW() - INTERVAL 20 MINUTE, NULL, NULL, 'in_progress', '192.168.1.100'),
(5, 3, 1, DATE_SUB(NOW(), INTERVAL 3 DAY), DATE_SUB(NOW(), INTERVAL 3 DAY) + INTERVAL 60 MINUTE, 3600, 'submitted', '192.168.1.102');

-- ─────────────────────────────────────────────────────
-- Sample User Answers
-- ─────────────────────────────────────────────────────
INSERT INTO `user_answers` 
(`attempt_id`, `question_id`, `option_id`, `is_marked_review`) 
VALUES
-- User 3, Exam 1 Attempt 1
(1, 1, 1, 0),
(1, 2, 5, 0),
(1, 3, 9, 0),
(1, 4, 13, 0),

-- User 4, Exam 1 Attempt 1
(2, 1, 1, 0),
(2, 2, 6, 1),
(2, 3, 9, 0),
(2, 4, 13, 0),

-- User 5, Exam 3 Attempt 1
(4, 7, 29, 0),
(4, 8, 33, 0);

-- ─────────────────────────────────────────────────────
-- Sample Exam Results
-- ─────────────────────────────────────────────────────
INSERT INTO `exam_results` 
(`attempt_id`, `user_id`, `exam_id`, `total_marks`, `obtained_marks`, `correct_count`, `wrong_count`, `skipped_count`, `percentage`, `is_passed`) 
VALUES
(1, 3, 1, 100, 86, 4, 0, 0, 86, 1),
(2, 4, 1, 100, 75, 3, 1, 0, 75, 1),
(4, 5, 3, 100, 95, 2, 0, 0, 95, 1);

-- ─────────────────────────────────────────────────────
-- Sample Notifications
-- ─────────────────────────────────────────────────────
INSERT INTO `notifications` 
(`user_id`, `title`, `message`, `is_read`) 
VALUES
(3, 'Exam Result', 'Your result for Math Basics Exam is ready', 1),
(4, 'Exam Enrollment', 'You have been enrolled for Advanced Algebra', 0),
(5, 'Exam Started', 'Physics Fundamentals exam has started', 1),
(6, 'New Exam', 'A new exam Chemistry Quiz has been added', 0);

-- ─────────────────────────────────────────────────────
-- End of Sample Data
-- ─────────────────────────────────────────────────────
-- Total records inserted:
-- Users: 7
-- Categories: 5
-- Exams: 5
-- Questions: 10
-- Question Options: 40
-- Exam Questions: 10
-- Exam Enrollments: 12
-- Exam Attempts: 4
-- User Answers: 10
-- Exam Results: 3
-- Notifications: 4
-- ─────────────────────────────────────────────────────
