import express from 'express';
import cors from 'cors';
import initSqlJs from 'sql.js';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DB_PATH = path.join(__dirname, 'interactions.db');

let db: any;

async function initDB() {
  const SQL = await initSqlJs();

  // Load existing DB from disk, or create a new one
  if (fs.existsSync(DB_PATH)) {
    const fileBuffer = fs.readFileSync(DB_PATH);
    db = new SQL.Database(fileBuffer);
  } else {
    db = new SQL.Database();
  }

  db.run(`
    CREATE TABLE IF NOT EXISTS interactions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      hcpName TEXT,
      hospital TEXT,
      specialization TEXT,
      interactionType TEXT,
      interactionDate TEXT,
      interactionTime TEXT,
      attendees TEXT,
      topicsDiscussed TEXT,
      materialsShared TEXT,
      samplesDistributed TEXT,
      sentiment TEXT,
      outcomes TEXT,
      followUpRequired INTEGER,
      followUpDate TEXT,
      followUpActions TEXT,
      summary TEXT,
      savedAt TEXT
    )
  `);

  saveToDisk();
}

// Persist DB to disk after every write
function saveToDisk() {
  const data = db.export();
  fs.writeFileSync(DB_PATH, Buffer.from(data));
}

const app = express();
app.use(cors());
app.use(express.json());

// POST /api/interactions — save a new interaction
app.post('/api/interactions', (req, res) => {
  const d = req.body;
  const savedAt = new Date().toISOString();

  db.run(
    `INSERT INTO interactions (
      hcpName, hospital, specialization, interactionType,
      interactionDate, interactionTime, attendees, topicsDiscussed,
      materialsShared, samplesDistributed, sentiment, outcomes,
      followUpRequired, followUpDate, followUpActions, summary, savedAt
    ) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`,
    [
      d.hcpName || '',
      d.hospital || '',
      d.specialization || '',
      d.interactionType || '',
      d.interactionDate || '',
      d.interactionTime || '',
      d.attendees || '',
      d.topicsDiscussed || '',
      Array.isArray(d.materialsShared) ? d.materialsShared.join(', ') : (d.materialsShared || ''),
      Array.isArray(d.samplesDistributed) ? d.samplesDistributed.join(', ') : (d.samplesDistributed || ''),
      d.sentiment || '',
      d.outcomes || '',
      d.followUpRequired ? 1 : 0,
      d.followUpDate || '',
      d.followUpActions || '',
      d.summary || '',
      savedAt,
    ]
  );

  const result = db.exec('SELECT last_insert_rowid() as id');
  const id = result[0]?.values[0]?.[0];
  saveToDisk();

  res.json({ success: true, id });
});

// GET /api/interactions — fetch all saved interactions
app.get('/api/interactions', (_req, res) => {
  const result = db.exec('SELECT * FROM interactions ORDER BY savedAt DESC');
  if (!result.length) return res.json([]);

  const cols = result[0].columns;
  const rows = result[0].values.map((row: any[]) => {
    const obj: Record<string, any> = {};
    cols.forEach((col: string, i: number) => { obj[col] = row[i]; });
    return obj;
  });

  res.json(rows);
});

// DELETE /api/interactions/:id
app.delete('/api/interactions/:id', (req, res) => {
  db.run('DELETE FROM interactions WHERE id = ?', [req.params.id]);
  saveToDisk();
  res.json({ success: true });
});

const PORT = 4000;

initDB().then(() => {
  app.listen(PORT, () => {
    console.log(`✅ HCP CRM API running at http://localhost:${PORT}`);
    console.log(`   Database: ${DB_PATH}`);
  });
});
