const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'public')));

// Database initialization
const db = new sqlite3.Database(path.join(__dirname, 'cattle.db'), (err) => {
  if (err) {
    console.error('Error opening database:', err);
  } else {
    console.log('Connected to SQLite database');
    initializeDatabase();
  }
});

// Initialize database schema
function initializeDatabase() {
  db.serialize(() => {
    // Create cattle table
    db.run(`
      CREATE TABLE IF NOT EXISTS cattle (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        ear_tag TEXT UNIQUE NOT NULL,
        name TEXT NOT NULL,
        date_of_birth TEXT NOT NULL,
        skin_color TEXT NOT NULL,
        mother_id INTEGER,
        father_id INTEGER,
        gender TEXT NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (mother_id) REFERENCES cattle(id),
        FOREIGN KEY (father_id) REFERENCES cattle(id)
      )
    `, (err) => {
      if (err) console.error('Error creating cattle table:', err);
      else console.log('Cattle table ready');
    });
  });
}

// Routes

// Get all cattle
app.get('/api/cattle', (req, res) => {
  db.all('SELECT * FROM cattle ORDER BY id DESC', (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json(rows || []);
  });
});

// Get cattle by ID
app.get('/api/cattle/:id', (req, res) => {
  const { id } = req.params;
  db.get('SELECT * FROM cattle WHERE id = ?', [id], (err, row) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    if (!row) {
      res.status(404).json({ error: 'Cattle not found' });
      return;
    }
    res.json(row);
  });
});

// Get cattle family tree (with parents)
app.get('/api/cattle/:id/family', (req, res) => {
  const { id } = req.params;
  
  db.get('SELECT * FROM cattle WHERE id = ?', [id], (err, cattle) => {
    if (err || !cattle) {
      res.status(404).json({ error: 'Cattle not found' });
      return;
    }

    const result = { ...cattle, mother: null, father: null, children: [] };

    // Get mother
    if (cattle.mother_id) {
      db.get('SELECT * FROM cattle WHERE id = ?', [cattle.mother_id], (err, mother) => {
        if (mother) result.mother = mother;
        
        // Get father
        if (cattle.father_id) {
          db.get('SELECT * FROM cattle WHERE id = ?', [cattle.father_id], (err, father) => {
            if (father) result.father = father;
            
            // Get children
            db.all('SELECT * FROM cattle WHERE mother_id = ? OR father_id = ?', 
              [id, id], (err, children) => {
              if (children) result.children = children;
              res.json(result);
            });
          });
        } else {
          db.all('SELECT * FROM cattle WHERE mother_id = ? OR father_id = ?', 
            [id, id], (err, children) => {
            if (children) result.children = children;
            res.json(result);
          });
        }
      });
    } else {
      if (cattle.father_id) {
        db.get('SELECT * FROM cattle WHERE id = ?', [cattle.father_id], (err, father) => {
          if (father) result.father = father;
          
          db.all('SELECT * FROM cattle WHERE mother_id = ? OR father_id = ?', 
            [id, id], (err, children) => {
            if (children) result.children = children;
            res.json(result);
          });
        });
      } else {
        db.all('SELECT * FROM cattle WHERE mother_id = ? OR father_id = ?', 
          [id, id], (err, children) => {
          if (children) result.children = children;
          res.json(result);
        });
      }
    }
  });
});

// Add new cattle
app.post('/api/cattle', (req, res) => {
  const { ear_tag, name, date_of_birth, skin_color, mother_id, father_id, gender } = req.body;

  if (!ear_tag || !name || !date_of_birth || !skin_color || !gender) {
    res.status(400).json({ error: 'Missing required fields' });
    return;
  }

  db.run(
    `INSERT INTO cattle (ear_tag, name, date_of_birth, skin_color, mother_id, father_id, gender)
     VALUES (?, ?, ?, ?, ?, ?, ?)`,
    [ear_tag, name, date_of_birth, skin_color, mother_id || null, father_id || null, gender],
    function (err) {
      if (err) {
        res.status(400).json({ error: err.message });
        return;
      }
      res.status(201).json({ id: this.lastID, message: 'Cattle added successfully' });
    }
  );
});

// Update cattle
app.put('/api/cattle/:id', (req, res) => {
  const { id } = req.params;
  const { name, date_of_birth, skin_color, mother_id, father_id, gender } = req.body;

  db.run(
    `UPDATE cattle 
     SET name = ?, date_of_birth = ?, skin_color = ?, mother_id = ?, father_id = ?, gender = ?
     WHERE id = ?`,
    [name, date_of_birth, skin_color, mother_id || null, father_id || null, gender, id],
    function (err) {
      if (err) {
        res.status(400).json({ error: err.message });
        return;
      }
      res.json({ message: 'Cattle updated successfully' });
    }
  );
});

// Delete cattle
app.delete('/api/cattle/:id', (req, res) => {
  const { id } = req.params;

  db.run('DELETE FROM cattle WHERE id = ?', [id], function (err) {
    if (err) {
      res.status(400).json({ error: err.message });
      return;
    }
    res.json({ message: 'Cattle deleted successfully' });
  });
});

// Serve root
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Start server
app.listen(PORT, () => {
  console.log(`Cattle Family Tree server running at http://localhost:${PORT}`);
  console.log('Press Ctrl+C to stop the server');
});
