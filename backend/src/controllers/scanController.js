const { analyzeWithAI } = require('../services/aiService');
const { UrlScan, EmailReport, MessageReport, JobReport, ThreatLog } = require('../models/ScanModels');
const { Op } = require('sequelize');

const getSeverity = (score) => {
  if (score >= 80) return 'critical';
  if (score >= 60) return 'high';
  if (score >= 40) return 'medium';
  return 'low';
};

exports.scanUrl = async (req, res) => {
  try {
    const { url } = req.body;
    if (!url) return res.status(400).json({ success: false, message: 'URL required' });
    const analysis = await analyzeWithAI('url', url);
    const scan = await UrlScan.create({ url, threat_score: analysis.threat_score, result: analysis.result, details: analysis, user_id: req.user?.id });
    if (analysis.threat_score > 40) {
      await ThreatLog.create({ attack_type: 'Phishing URL', severity: getSeverity(analysis.threat_score), user_id: req.user?.id, scan_type: 'url', scan_id: scan.id });
    }
    res.json({ success: true, data: { ...scan.toJSON(), ...analysis } });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.analyzeEmail = async (req, res) => {
  try {
    const { email_content } = req.body;
    if (!email_content) return res.status(400).json({ success: false, message: 'Email content required' });
    const analysis = await analyzeWithAI('email', email_content);
    const report = await EmailReport.create({ email_content, scam_probability: analysis.scam_probability, result: analysis.result, details: analysis, user_id: req.user?.id });
    if (analysis.scam_probability > 40) {
      await ThreatLog.create({ attack_type: 'Phishing Email', severity: getSeverity(analysis.scam_probability), user_id: req.user?.id, scan_type: 'email', scan_id: report.id });
    }
    res.json({ success: true, data: { ...report.toJSON(), ...analysis } });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.analyzeMessage = async (req, res) => {
  try {
    const { message_content } = req.body;
    if (!message_content) return res.status(400).json({ success: false, message: 'Message content required' });
    const analysis = await analyzeWithAI('message', message_content);
    const report = await MessageReport.create({ message_content, fraud_score: analysis.fraud_score, result: analysis.result, details: analysis, user_id: req.user?.id });
    if (analysis.fraud_score > 40) {
      await ThreatLog.create({ attack_type: 'Scam Message', severity: getSeverity(analysis.fraud_score), user_id: req.user?.id, scan_type: 'message', scan_id: report.id });
    }
    res.json({ success: true, data: { ...report.toJSON(), ...analysis } });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.analyzeJob = async (req, res) => {
  try {
    const { company_name, job_description } = req.body;
    if (!job_description) return res.status(400).json({ success: false, message: 'Job description required' });
    const content = company_name ? `Company: ${company_name}\n\n${job_description}` : job_description;
    const analysis = await analyzeWithAI('job', content);
    const report = await JobReport.create({ company_name, job_description, trust_score: analysis.trust_score, result: analysis.result, details: analysis, user_id: req.user?.id });
    if (analysis.trust_score < 60) {
      await ThreatLog.create({ attack_type: 'Fake Job Posting', severity: getSeverity(100 - analysis.trust_score), user_id: req.user?.id, scan_type: 'job', scan_id: report.id });
    }
    res.json({ success: true, data: { ...report.toJSON(), ...analysis } });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getDashboard = async (req, res) => {
  try {
    const userId = req.user?.id;
    const where = userId ? { user_id: userId } : {};
    const [urlScans, emailReports, messageReports, jobReports, threatLogs] = await Promise.all([
      UrlScan.findAll({ where, order: [['createdAt', 'DESC']], limit: 10 }),
      EmailReport.findAll({ where, order: [['createdAt', 'DESC']], limit: 10 }),
      MessageReport.findAll({ where, order: [['createdAt', 'DESC']], limit: 10 }),
      JobReport.findAll({ where, order: [['createdAt', 'DESC']], limit: 10 }),
      ThreatLog.findAll({ where: userId ? { user_id: userId } : {}, order: [['createdAt', 'DESC']], limit: 20 })
    ]);
    const totalScans = urlScans.length + emailReports.length + messageReports.length + jobReports.length;
    const threats = threatLogs.length;
    res.json({
      success: true,
      data: {
        stats: { totalScans, threats, urlScans: urlScans.length, emailReports: emailReports.length, messageReports: messageReports.length, jobReports: jobReports.length },
        recentScans: { urls: urlScans, emails: emailReports, messages: messageReports, jobs: jobReports },
        threatLogs
      }
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
