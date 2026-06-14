const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const UrlScan = sequelize.define('UrlScan', {
  id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  url: { type: DataTypes.TEXT, allowNull: false },
  threat_score: { type: DataTypes.FLOAT, defaultValue: 0 },
  result: { type: DataTypes.ENUM('safe', 'suspicious', 'dangerous'), defaultValue: 'safe' },
  details: { type: DataTypes.JSON },
  user_id: { type: DataTypes.UUID }
}, { tableName: 'url_scans' });

const EmailReport = sequelize.define('EmailReport', {
  id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  email_content: { type: DataTypes.TEXT, allowNull: false },
  scam_probability: { type: DataTypes.FLOAT, defaultValue: 0 },
  result: { type: DataTypes.ENUM('legitimate', 'suspicious', 'phishing'), defaultValue: 'legitimate' },
  details: { type: DataTypes.JSON },
  user_id: { type: DataTypes.UUID }
}, { tableName: 'email_reports' });

const MessageReport = sequelize.define('MessageReport', {
  id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  message_content: { type: DataTypes.TEXT, allowNull: false },
  fraud_score: { type: DataTypes.FLOAT, defaultValue: 0 },
  result: { type: DataTypes.ENUM('legitimate', 'suspicious', 'scam'), defaultValue: 'legitimate' },
  details: { type: DataTypes.JSON },
  user_id: { type: DataTypes.UUID }
}, { tableName: 'message_reports' });

const JobReport = sequelize.define('JobReport', {
  id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  company_name: { type: DataTypes.STRING },
  job_description: { type: DataTypes.TEXT, allowNull: false },
  trust_score: { type: DataTypes.FLOAT, defaultValue: 0 },
  result: { type: DataTypes.ENUM('legitimate', 'suspicious', 'fake'), defaultValue: 'legitimate' },
  details: { type: DataTypes.JSON },
  user_id: { type: DataTypes.UUID }
}, { tableName: 'job_reports' });

const ThreatLog = sequelize.define('ThreatLog', {
  id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  attack_type: { type: DataTypes.STRING },
  severity: { type: DataTypes.ENUM('low', 'medium', 'high', 'critical'), defaultValue: 'low' },
  user_id: { type: DataTypes.UUID },
  scan_type: { type: DataTypes.STRING },
  scan_id: { type: DataTypes.UUID }
}, { tableName: 'threat_logs' });

module.exports = { UrlScan, EmailReport, MessageReport, JobReport, ThreatLog };
