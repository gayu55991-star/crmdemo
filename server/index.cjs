const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const DB_PATH = path.join(__dirname, 'interactions.json');
const PORT = 4000;

// ── Helpers ───────────────────────────────────────────────────
function readDB() {
  if (!fs.existsSync(DB_PATH)) return [];
  try { return JSON.parse(fs.readFileSync(DB_PATH, 'utf8')); }
  catch { return []; }
}

function writeDB(data) {
  fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2));
}

// ── Express App ───────────────────────────────────────────────
const app = express();
app.use(cors());
app.use(express.json());

// POST /api/interactions — save interaction
app.post('/api/interactions', (req, res) => {
  const d = req.body;
  const records = readDB();
  const newRecord = {
    id: Date.now(),
    hcpName: d.hcpName || '',
    hospital: d.hospital || '',
    specialization: d.specialization || '',
    interactionType: d.interactionType || '',
    interactionDate: d.interactionDate || '',
    interactionTime: d.interactionTime || '',
    attendees: d.attendees || '',
    topicsDiscussed: d.topicsDiscussed || '',
    materialsShared: Array.isArray(d.materialsShared) ? d.materialsShared.join(', ') : (d.materialsShared || ''),
    samplesDistributed: Array.isArray(d.samplesDistributed) ? d.samplesDistributed.join(', ') : (d.samplesDistributed || ''),
    sentiment: d.sentiment || '',
    outcomes: d.outcomes || '',
    followUpRequired: d.followUpRequired ? 1 : 0,
    followUpDate: d.followUpDate || '',
    followUpActions: d.followUpActions || '',
    summary: d.summary || '',
    savedAt: new Date().toISOString(),
  };
  records.unshift(newRecord);
  writeDB(records);
  console.log('💾 Saved interaction ID:' + newRecord.id + ' — ' + (newRecord.hcpName || 'Unknown HCP'));
  res.json({ success: true, id: newRecord.id });
});

// GET /api/interactions — get all
app.get('/api/interactions', function(_req, res) {
  res.json(readDB());
});

// DELETE /api/interactions/:id
app.delete('/api/interactions/:id', function(req, res) {
  const records = readDB().filter(function(r) { return String(r.id) !== String(req.params.id); });
  writeDB(records);
  res.json({ success: true });
});

// Health check
app.get('/api/health', function(_req, res) {
  res.json({ status: 'ok', uptime: process.uptime() });
});

// ── Start Server ──────────────────────────────────────────────
const server = require('http').createServer(app);
server.listen(PORT, function() {
  console.log('');
  console.log('  ✅ HCP CRM API running at http://localhost:' + PORT);
  console.log('  📁 Data file: ' + DB_PATH);
  console.log('');
});

server.on('error', function(err) {
  if (err.code === 'EADDRINUSE') {
    console.error('❌ Port ' + PORT + ' is already in use. Kill the other process or change the port.');
  } else {
    console.error('❌ Server error:', err);
  }
  process.exit(1);
});

// Keep the process alive
process.on('SIGINT', function() {
  console.log('\\n👋 Server shutting down...');
  server.close();
  process.exit(0);
});
