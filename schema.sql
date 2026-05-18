-- =====================================================
-- CBT (Computer-Based Test) Database Schema
-- SQL Script to Create All Tables
-- =====================================================
-- Run this script to set up the complete database schema
-- Database: MySQL/MariaDB Compatible
-- =====================================================

-- Set SQL Mode
use nits_cbt;

SET FOREIGN_KEY_CHECKS = 0;

-- ─────────────────────────────────────────────────────
-- 1. USERS TABLE
-- ─────────────────────────────────────────────────────
DROP TABLE IF EXISTS `users`;
CREATE TABLE `users` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `full_name` VARCHAR(255) NOT NULL,
  `email` VARCHAR(255) NOT NULL UNIQUE,
  `password` VARCHAR(255) NOT NULL,
  `role` ENUM('super admin', 'admin', 'student') DEFAULT 'student',
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX `idx_email` (`email`),
  INDEX `idx_role` (`role`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ─────────────────────────────────────────────────────
-- 2. CATEGORIES TABLE
-- ─────────────────────────────────────────────────────
DROP TABLE IF EXISTS `categories`;
CREATE TABLE `categories` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `name` VARCHAR(100) NOT NULL,
  `description` TEXT,
  `created_by` INT UNSIGNED,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (`created_by`) REFERENCES `users`(`id`) ON DELETE SET NULL ON UPDATE CASCADE,
  INDEX `idx_created_by` (`created_by`),
  INDEX `idx_name` (`name`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ─────────────────────────────────────────────────────
-- 3. EXAMS TABLE
-- ─────────────────────────────────────────────────────
DROP TABLE IF EXISTS `exams`;
CREATE TABLE `exams` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `category_id` INT UNSIGNED,
  `title` VARCHAR(255) NOT NULL,
  `description` TEXT,
  `subject` VARCHAR(255) NOT NULL,
  `duration` INT NOT NULL DEFAULT 0 COMMENT 'Duration in minutes',
  `total_marks` INT NOT NULL DEFAULT 0,
  `passing_marks` INT NOT NULL DEFAULT 0,
  `status` ENUM('draft', 'published', 'completed') DEFAULT 'draft',
  `is_active` TINYINT(1) NOT NULL DEFAULT 1,
  `is_deleted` TINYINT(1) NOT NULL DEFAULT 0,
  `total_questions` INT DEFAULT 0,
  `allowed_attempts` INT NOT NULL DEFAULT 1,
  `created_by` INT UNSIGNED NOT NULL,
  `start_time` DATETIME,
  `end_time` DATETIME,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (`category_id`) REFERENCES `categories`(`id`) ON DELETE SET NULL ON UPDATE CASCADE,
  FOREIGN KEY (`created_by`) REFERENCES `users`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE,
  INDEX `idx_category_id` (`category_id`),
  INDEX `idx_created_by` (`created_by`),
  INDEX `idx_status` (`status`),
  INDEX `idx_is_deleted` (`is_deleted`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ─────────────────────────────────────────────────────
-- 4. QUESTIONS TABLE
-- ─────────────────────────────────────────────────────
DROP TABLE IF EXISTS `questions`;
CREATE TABLE `questions` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `exam_id` INT UNSIGNED,
  `title` TEXT NOT NULL,
  `type` ENUM('single_correct', 'multiple_correct', 'true_false') DEFAULT 'single_correct',
  `difficulty_level` ENUM('easy', 'medium', 'hard') DEFAULT 'medium',
  `marks` FLOAT DEFAULT 1,
  `negative_marks` FLOAT DEFAULT 0,
  `explanation` TEXT,
  `image_url` VARCHAR(255),
  `order_index` INT DEFAULT 0,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `deleted_at` TIMESTAMP NULL,
  FOREIGN KEY (`exam_id`) REFERENCES `exams`(`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  INDEX `idx_exam_id` (`exam_id`),
  INDEX `idx_type` (`type`),
  INDEX `idx_difficulty_level` (`difficulty_level`),
  INDEX `idx_deleted_at` (`deleted_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ─────────────────────────────────────────────────────
-- 5. QUESTION_OPTIONS TABLE
-- ─────────────────────────────────────────────────────
DROP TABLE IF EXISTS `question_options`;
CREATE TABLE `question_options` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `question_id` INT UNSIGNED NOT NULL,
  `option_text` TEXT NOT NULL,
  `image_url` VARCHAR(255),
  `is_correct` TINYINT(1) DEFAULT 0,
  `order_index` INT DEFAULT 0,
  `deleted_at` TIMESTAMP NULL,
  FOREIGN KEY (`question_id`) REFERENCES `questions`(`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  INDEX `idx_question_id` (`question_id`),
  INDEX `idx_is_correct` (`is_correct`),
  INDEX `idx_deleted_at` (`deleted_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ─────────────────────────────────────────────────────
-- 6. EXAM_QUESTIONS TABLE (Junction Table)
-- ─────────────────────────────────────────────────────
DROP TABLE IF EXISTS `exam_questions`;
CREATE TABLE `exam_questions` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `exam_id` INT UNSIGNED NOT NULL,
  `question_id` INT UNSIGNED NOT NULL,
  `display_order` INT DEFAULT 0,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (`exam_id`) REFERENCES `exams`(`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  FOREIGN KEY (`question_id`) REFERENCES `questions`(`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  UNIQUE KEY `uq_exam_question` (`exam_id`, `question_id`),
  INDEX `idx_exam_id` (`exam_id`),
  INDEX `idx_question_id` (`question_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ─────────────────────────────────────────────────────
-- 7. EXAM_ENROLLMENTS TABLE
-- ─────────────────────────────────────────────────────
DROP TABLE IF EXISTS `exam_enrollments`;
CREATE TABLE `exam_enrollments` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `user_id` INT UNSIGNED NOT NULL,
  `exam_id` INT UNSIGNED NOT NULL,
  `enrolled_by` INT UNSIGNED,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  FOREIGN KEY (`exam_id`) REFERENCES `exams`(`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  FOREIGN KEY (`enrolled_by`) REFERENCES `users`(`id`) ON DELETE SET NULL ON UPDATE CASCADE,
  UNIQUE KEY `uq_user_exam` (`user_id`, `exam_id`),
  INDEX `idx_user_id` (`user_id`),
  INDEX `idx_exam_id` (`exam_id`),
  INDEX `idx_enrolled_by` (`enrolled_by`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ─────────────────────────────────────────────────────
-- 8. EXAM_ATTEMPTS TABLE
-- ─────────────────────────────────────────────────────
DROP TABLE IF EXISTS `exam_attempts`;
CREATE TABLE `exam_attempts` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `user_id` INT UNSIGNED NOT NULL,
  `exam_id` INT UNSIGNED NOT NULL,
  `attempt_number` INT DEFAULT 1,
  `started_at` DATETIME DEFAULT CURRENT_TIMESTAMP,
  `submitted_at` DATETIME,
  `time_taken_sec` INT COMMENT 'Time taken in seconds',
  `status` ENUM('in_progress', 'submitted', 'timed_out', 'abandoned') DEFAULT 'in_progress',
  `ip_address` VARCHAR(45) COMMENT 'IPv4 or IPv6',
  FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  FOREIGN KEY (`exam_id`) REFERENCES `exams`(`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  INDEX `idx_user_id` (`user_id`),
  INDEX `idx_exam_id` (`exam_id`),
  INDEX `idx_status` (`status`),
  INDEX `idx_user_exam` (`user_id`, `exam_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ─────────────────────────────────────────────────────
-- 9. EXAM_RESULTS TABLE
-- ─────────────────────────────────────────────────────
DROP TABLE IF EXISTS `exam_results`;
CREATE TABLE `exam_results` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `attempt_id` INT UNSIGNED NOT NULL UNIQUE,
  `user_id` INT UNSIGNED NOT NULL,
  `exam_id` INT UNSIGNED NOT NULL,
  `total_marks` DECIMAL(8, 2) DEFAULT 0,
  `obtained_marks` DECIMAL(8, 2) DEFAULT 0,
  `correct_count` INT DEFAULT 0,
  `wrong_count` INT DEFAULT 0,
  `skipped_count` INT DEFAULT 0,
  `percentage` DECIMAL(5, 2),
  `is_passed` TINYINT(1) DEFAULT 0,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (`attempt_id`) REFERENCES `exam_attempts`(`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  FOREIGN KEY (`exam_id`) REFERENCES `exams`(`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  INDEX `idx_attempt_id` (`attempt_id`),
  INDEX `idx_user_id` (`user_id`),
  INDEX `idx_exam_id` (`exam_id`),
  INDEX `idx_is_passed` (`is_passed`),
  INDEX `idx_percentage` (`percentage`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ─────────────────────────────────────────────────────
-- 10. USER_ANSWERS TABLE
-- ─────────────────────────────────────────────────────
DROP TABLE IF EXISTS `user_answers`;
CREATE TABLE `user_answers` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `attempt_id` INT UNSIGNED NOT NULL,
  `question_id` INT UNSIGNED NOT NULL,
  `option_id` INT UNSIGNED,
  `answer_text` TEXT COMMENT 'For short answer/descriptive questions',
  `is_marked_review` TINYINT(1) DEFAULT 0,
  `answered_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (`attempt_id`) REFERENCES `exam_attempts`(`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  FOREIGN KEY (`question_id`) REFERENCES `questions`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE,
  FOREIGN KEY (`option_id`) REFERENCES `question_options`(`id`) ON DELETE SET NULL ON UPDATE CASCADE,
  INDEX `idx_attempt_id` (`attempt_id`),
  INDEX `idx_question_id` (`question_id`),
  INDEX `idx_option_id` (`option_id`),
  INDEX `idx_is_marked_review` (`is_marked_review`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ─────────────────────────────────────────────────────
-- 11. NOTIFICATIONS TABLE
-- ─────────────────────────────────────────────────────
DROP TABLE IF EXISTS `notifications`;
CREATE TABLE `notifications` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `user_id` INT UNSIGNED NOT NULL,
  `title` VARCHAR(200),
  `message` TEXT,
  `is_read` TINYINT(1) DEFAULT 0,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  INDEX `idx_user_id` (`user_id`),
  INDEX `idx_is_read` (`is_read`),
  INDEX `idx_created_at` (`created_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ─────────────────────────────────────────────────────
-- Enable Foreign Key Checks
-- ─────────────────────────────────────────────────────
SET FOREIGN_KEY_CHECKS = 1;

-- ─────────────────────────────────────────────────────
-- Schema Summary
-- ─────────────────────────────────────────────────────
/*
Table Hierarchy:
  1. users (11 columns)
  2. categories (FK: users.id)
  3. exams (FK: categories.id, users.id)
  4. questions (FK: exams.id)
  5. question_options (FK: questions.id)
  6. exam_questions (FK: exams.id, questions.id) [Junction]
  7. exam_enrollments (FK: users.id, exams.id)
  8. exam_attempts (FK: users.id, exams.id)
  9. exam_results (FK: exam_attempts.id, users.id, exams.id)
  10. user_answers (FK: exam_attempts.id, questions.id, question_options.id)
  11. notifications (FK: users.id)

Total Tables: 11
Total Relationships: 17 Foreign Keys
*/
