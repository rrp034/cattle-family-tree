const { app, BrowserWindow, Menu, ipcMain } = require('electron');
const path = require('path');
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const sqlite3 = require('sqlite3').verbose();

let mainWindow;
let expressServer;

// Create Express server in background
function startExpressServer() {
  const expressApp = express();
  expressApp.use(cors());
  expressApp.use(bodyParser.json());
  expressApp.use(express.static(path.join(__dirname, 'public')));
  expressApp.use('/img', express.static(path.join(__dirname, 'public', 'img')));

  // Initialize database
  const dbPath = path.join(app.getPath('userData'), 'cattle.db');
  const db = new sqlite3.Database(dbPath, (err) => {
    if (err) {
      console.error('Database error:', err);
      return;
    }
    console.log('Connected to SQLite database at:', dbPath);
    
    // Create tables if they don't exist
    db.run(`
      CREATE TABLE IF NOT EXISTS cattle (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        ear_tag TEXT UNIQUE NOT NULL,
        name TEXT NOT NULL,
        date_of_birth TEXT NOT NULL,
        skin_color TEXT NOT NULL,
        gender TEXT NOT NULL,
        mother_id INTEGER,
        father_id INTEGER,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (mother_id) REFERENCES cattle(id),
        FOREIGN KEY (father_id) REFERENCES cattle(id)
      )
    `, (err) => {
      if (err) {
        console.error('Cattle table creation error:', err);
      } else {
        console.log('Cattle table ready');
      }
    });

    db.run(`
      CREATE TABLE IF NOT EXISTS horses (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        registration_id TEXT UNIQUE NOT NULL,
        name TEXT NOT NULL,
        date_of_birth TEXT NOT NULL,
        coat_color TEXT NOT NULL,
        gender TEXT NOT NULL,
        mother_id INTEGER,
        father_id INTEGER,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (mother_id) REFERENCES horses(id),
        FOREIGN KEY (father_id) REFERENCES horses(id)
      )
    `, (err) => {
      if (err) {
        console.error('Horses table creation error:', err);
      } else {
        console.log('Horses table ready');
      }
    });
  });

  // API Endpoints
  expressApp.get('/api/cattle', (req, res) => {
    db.all('SELECT * FROM cattle ORDER BY created_at DESC', (err, rows) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json(rows || []);
    });
  });

  expressApp.post('/api/cattle', (req, res) => {
    const { ear_tag, name, date_of_birth, skin_color, gender, mother_id, father_id } = req.body;
    db.run(
      `INSERT INTO cattle (ear_tag, name, date_of_birth, skin_color, gender, mother_id, father_id) 
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [ear_tag, name, date_of_birth, skin_color, gender, mother_id || null, father_id || null],
      function(err) {
        if (err) return res.status(400).json({ error: err.message });
        res.json({ id: this.lastID, message: 'Cattle added successfully' });
      }
    );
  });

  expressApp.get('/api/cattle/:id', (req, res) => {
    db.get('SELECT * FROM cattle WHERE id = ?', [req.params.id], (err, row) => {
      if (err) return res.status(500).json({ error: err.message });
      if (!row) return res.status(404).json({ error: 'Cattle not found' });
      res.json(row);
    });
  });

  expressApp.get('/api/cattle/:id/family', (req, res) => {
    const id = req.params.id;
    db.get('SELECT * FROM cattle WHERE id = ?', [id], (err, cattle) => {
      if (err) return res.status(500).json({ error: err.message });
      if (!cattle) return res.status(404).json({ error: 'Cattle not found' });

      let result = { ...cattle, parents: {}, offspring: [] };

      // Get parents
      if (cattle.mother_id) {
        db.get('SELECT * FROM cattle WHERE id = ?', [cattle.mother_id], (err, mother) => {
          if (!err && mother) result.parents.mother = mother;
        });
      }
      if (cattle.father_id) {
        db.get('SELECT * FROM cattle WHERE id = ?', [cattle.father_id], (err, father) => {
          if (!err && father) result.parents.father = father;
        });
      }

      // Get offspring
      db.all('SELECT * FROM cattle WHERE mother_id = ? OR father_id = ?', [id, id], (err, offspring) => {
        if (!err && offspring) result.offspring = offspring;
        res.json(result);
      });
    });
  });

  expressApp.put('/api/cattle/:id', (req, res) => {
    const { name, date_of_birth, skin_color, gender, mother_id, father_id } = req.body;
    db.run(
      `UPDATE cattle SET name = ?, date_of_birth = ?, skin_color = ?, gender = ?, mother_id = ?, father_id = ? WHERE id = ?`,
      [name, date_of_birth, skin_color, gender, mother_id || null, father_id || null, req.params.id],
      function(err) {
        if (err) return res.status(400).json({ error: err.message });
        res.json({ message: 'Cattle updated successfully' });
      }
    );
  });

  expressApp.delete('/api/cattle/:id', (req, res) => {
    db.run('DELETE FROM cattle WHERE id = ?', [req.params.id], function(err) {
      if (err) return res.status(400).json({ error: err.message });
      res.json({ message: 'Cattle deleted successfully' });
    });
  });

  expressApp.get('/api/stats', (req, res) => {
    db.get('SELECT COUNT(*) as total FROM cattle', (err, row) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json(row || { total: 0 });
    });
  });

  // Horses API Endpoints
  expressApp.get('/api/horses', (req, res) => {
    db.all('SELECT * FROM horses ORDER BY created_at DESC', (err, rows) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json(rows || []);
    });
  });

  expressApp.post('/api/horses', (req, res) => {
    const { registration_id, name, date_of_birth, coat_color, gender, mother_id, father_id } = req.body;
    db.run(
      `INSERT INTO horses (registration_id, name, date_of_birth, coat_color, gender, mother_id, father_id) 
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [registration_id, name, date_of_birth, coat_color, gender, mother_id || null, father_id || null],
      function(err) {
        if (err) return res.status(400).json({ error: err.message });
        res.json({ id: this.lastID, message: 'Horse added successfully' });
      }
    );
  });

  expressApp.get('/api/horses/:id', (req, res) => {
    db.get('SELECT * FROM horses WHERE id = ?', [req.params.id], (err, row) => {
      if (err) return res.status(500).json({ error: err.message });
      if (!row) return res.status(404).json({ error: 'Horse not found' });
      res.json(row);
    });
  });

  expressApp.get('/api/horses/:id/family', (req, res) => {
    const id = req.params.id;
    db.get('SELECT * FROM horses WHERE id = ?', [id], (err, horse) => {
      if (err) return res.status(500).json({ error: err.message });
      if (!horse) return res.status(404).json({ error: 'Horse not found' });

      let result = { ...horse, parents: {}, offspring: [] };

      // Get parents
      if (horse.mother_id) {
        db.get('SELECT * FROM horses WHERE id = ?', [horse.mother_id], (err, mother) => {
          if (!err && mother) result.parents.mother = mother;
        });
      }
      if (horse.father_id) {
        db.get('SELECT * FROM horses WHERE id = ?', [horse.father_id], (err, father) => {
          if (!err && father) result.parents.father = father;
        });
      }

      // Get offspring
      db.all('SELECT * FROM horses WHERE mother_id = ? OR father_id = ?', [id, id], (err, offspring) => {
        if (!err && offspring) result.offspring = offspring;
        res.json(result);
      });
    });
  });

  expressApp.put('/api/horses/:id', (req, res) => {
    const { name, date_of_birth, coat_color, gender, mother_id, father_id } = req.body;
    db.run(
      `UPDATE horses SET name = ?, date_of_birth = ?, coat_color = ?, gender = ?, mother_id = ?, father_id = ? WHERE id = ?`,
      [name, date_of_birth, coat_color, gender, mother_id || null, father_id || null, req.params.id],
      function(err) {
        if (err) return res.status(400).json({ error: err.message });
        res.json({ message: 'Horse updated successfully' });
      }
    );
  });

  expressApp.delete('/api/horses/:id', (req, res) => {
    db.run('DELETE FROM horses WHERE id = ?', [req.params.id], function(err) {
      if (err) return res.status(400).json({ error: err.message });
      res.json({ message: 'Horse deleted successfully' });
    });
  });

  expressServer = expressApp.listen(0, 'localhost', () => {
    const port = expressServer.address().port;
    console.log(`Express server running on port ${port}`);
    if (mainWindow) {
      mainWindow.webContents.send('server-port', port);
      // Load from localhost server to properly serve static assets
      mainWindow.loadURL(`http://localhost:${port}`);
    }
  });
}

// Create window
function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1400,
    height: 900,
    minWidth: 1024,
    minHeight: 600,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      nodeIntegration: false,
      contextIsolation: true
    },
    icon: path.join(__dirname, 'assets', 'icon.png')
  });

  mainWindow.on('closed', () => {
    mainWindow = null;
  });

  // Start server after window is created
  startExpressServer();

  // Open DevTools in development (comment out for production)
  // mainWindow.webContents.openDevTools();
}

// App event handlers
app.on('ready', () => {
  createWindow();
  createMenu();
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    if (expressServer) {
      expressServer.close();
    }
    app.quit();
  }
});

app.on('activate', () => {
  if (mainWindow === null) {
    createWindow();
  }
});

// Create application menu
function createMenu() {
  const template = [
    {
      label: 'File',
      submenu: [
        {
          label: 'Exit',
          accelerator: 'CmdOrCtrl+Q',
          click: () => {
            app.quit();
          }
        }
      ]
    },
    {
      label: 'Edit',
      submenu: [
        { role: 'undo' },
        { role: 'redo' },
        { type: 'separator' },
        { role: 'cut' },
        { role: 'copy' },
        { role: 'paste' }
      ]
    },
    {
      label: 'Help',
      submenu: [
        {
          label: 'About Slippery Oaks Herd Registry',
          click: () => {
            if (mainWindow) {
              mainWindow.webContents.send('show-about');
            }
          }
        }
      ]
    }
  ];

  if (process.env.NODE_ENV === 'development') {
    template.push({
      label: 'Developer',
      submenu: [
        { role: 'toggleDevTools' },
        { role: 'reload' },
        { role: 'forceReload' }
      ]
    });
  }

  Menu.setApplicationMenu(Menu.buildFromTemplate(template));
}

// IPC Handlers
ipcMain.on('get-app-version', (event) => {
  event.reply('app-version', { version: app.getVersion() });
});

ipcMain.on('get-data-path', (event) => {
  event.reply('data-path', app.getPath('userData'));
});
