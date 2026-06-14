-- CyberShield AI - Database Setup Script
-- Run this in MySQL before starting the backend

CREATE DATABASE IF NOT EXISTS cybershield;
USE cybershield;

-- Note: Tables are auto-created by Sequelize on first run.
-- This script is provided for reference only.

-- Users table
CREATE TABLE IF NOT EXISTS users (
  id VARCHAR(36) PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  role ENUM('user', 'admin') DEFAULT 'user',
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- URL Scans
CREATE TABLE IF NOT EXISTS url_scans (
  id VARCHAR(36) PRIMARY KEY,
  url TEXT NOT NULL,
  threat_score FLOAT DEFAULT 0,
  result ENUM('safe', 'suspicious', 'dangerous') DEFAULT 'safe',
  details JSON,
  user_id VARCHAR(36),
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Email Reports
CREATE TABLE IF NOT EXISTS email_reports (
  id VARCHAR(36) PRIMARY KEY,
  email_content TEXT NOT NULL,
  scam_probability FLOAT DEFAULT 0,
  result ENUM('legitimate', 'suspicious', 'phishing') DEFAULT 'legitimate',
  details JSON,
  user_id VARCHAR(36),
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Message Reports
CREATE TABLE IF NOT EXISTS message_reports (
  id VARCHAR(36) PRIMARY KEY,
  message_content TEXT NOT NULL,
  fraud_score FLOAT DEFAULT 0,
  result ENUM('legitimate', 'suspicious', 'scam') DEFAULT 'legitimate',
  details JSON,
  user_id VARCHAR(36),
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Job Reports
CREATE TABLE IF NOT EXISTS job_reports (
  id VARCHAR(36) PRIMARY KEY,
  company_name VARCHAR(255),
  job_description TEXT NOT NULL,
  trust_score FLOAT DEFAULT 0,
  result ENUM('legitimate', 'suspicious', 'fake') DEFAULT 'legitimate',
  details JSON,
  user_id VARCHAR(36),
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Threat Logs
CREATE TABLE IF NOT EXISTS threat_logs (
  id VARCHAR(36) PRIMARY KEY,
  attack_type VARCHAR(255),
  severity ENUM('low', 'medium', 'high', 'critical') DEFAULT 'low',
  user_id VARCHAR(36),
  scan_type VARCHAR(100),
  scan_id VARCHAR(36),
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

SELECT 'CyberShield database setup complete!' AS status;
