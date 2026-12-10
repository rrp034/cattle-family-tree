#!/usr/bin/env node

/**
 * Database Management Script
 * Utilities for viewing, backing up, and managing the cattle database
 */

const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const fs = require('fs');
const { exec } = require('child_process');

const DB_PATH = path.join(__dirname, 'cattle.db');

function showHelp() {
  console.log(`
  Cattle Family Tree - Database Management

  Usage: node db-manage.js <command> [options]

  Commands:
    stats          - Show database statistics
    list           - List all cattle with details
    tree <id>      - Show family tree for cattle ID
    ancestors <id> - Show ancestors of cattle
    offspring <id> - Show offspring of cattle
    generations    - Calculate generations
    backup         - Create database backup
    export         - Export cattle as JSON
    help           - Show this message

  Examples:
    node db-manage.js stats              # Show database stats
    node db-manage.js list               # List all cattle
    node db-manage.js tree 5             # Show Bessie's family tree
    node db-manage.js ancestors 9        # Show Princess's ancestors
    node db-manage.js offspring 5        # Show Bessie's children
  `);
}

function connect() {
  return new Promise((resolve, reject) => {
    const db = new sqlite3.Database(DB_PATH, (err) => {
      if (err) reject(err);
      else resolve(db);
    });
  });
}

async function stats() {
  const db = await connect();
  
  return new Promise((resolve) => {
    db.get('SELECT COUNT(*) as count FROM cattle', (err, row) => {
      const totalCattle = row ? row.count : 0;

      db.get(`
        SELECT gender, COUNT(*) as count FROM cattle GROUP BY gender
      `, (err, row) => {
        const females = row ? row.count : 0;
        
        db.all(`SELECT * FROM cattle`, (err, cattle) => {
          const withParents = cattle.filter(c => c.mother_id || c.father_id).length;
          const withChildren = cattle.filter(c => 
            cattle.some(x => x.mother_id === c.id || x.father_id === c.id)
          ).length;

          console.log(`
╔════════════════════════════════════╗
║   Cattle Family Tree Statistics    ║
╚════════════════════════════════════╝

Total Cattle:           ${totalCattle}
Females:                ${cattle.filter(c => c.gender === 'Female').length}
Males:                  ${cattle.filter(c => c.gender === 'Male').length}
With Known Parents:     ${withParents}
With Offspring:         ${withChildren}
Orphans:                ${cattle.filter(c => !c.mother_id && !c.father_id).length}

Database Location:      ${DB_PATH}
Database Size:          ${(fs.statSync(DB_PATH).size / 1024).toFixed(2)} KB
          `);
          
          db.close();
          resolve();
        });
      });
    });
  });
}

async function list() {
  const db = await connect();
  
  return new Promise((resolve) => {
    db.all('SELECT * FROM cattle ORDER BY created_at DESC', (err, rows) => {
      if (!rows || rows.length === 0) {
        console.log('\nNo cattle found.\n');
        db.close();
        resolve();
        return;
      }

      console.log('\n' + '═'.repeat(130));
      console.log('ID  │ Ear Tag        │ Name           │ DOB        │ Gender │ Mother ID │ Father ID │ Skin Color │ Added');
      console.log('─'.repeat(130));

      rows.forEach(c => {
        const dob = new Date(c.date_of_birth).toLocaleDateString();
        const added = new Date(c.created_at).toLocaleString();
        const colorBox = `██ ${c.skin_color}`;
        
        console.log(
          `${String(c.id).padEnd(3)} │ ${c.ear_tag.padEnd(14)} │ ` +
          `${(c.name || 'N/A').padEnd(14)} │ ${dob} │ ` +
          `${c.gender.padEnd(6)} │ ${String(c.mother_id || '-').padEnd(9)} │ ` +
          `${String(c.father_id || '-').padEnd(9)} │ ${colorBox.padEnd(10)} │ ${added}`
        );
      });

      console.log('═'.repeat(130) + '\n');
      db.close();
      resolve();
    });
  });
}

async function tree(id) {
  const db = await connect();
  
  return new Promise((resolve) => {
    db.get('SELECT * FROM cattle WHERE id = ?', [id], (err, cattle) => {
      if (!cattle) {
        console.log(`\n❌ Cattle with ID ${id} not found.\n`);
        db.close();
        resolve();
        return;
      }

      console.log(`\n╔══════════════════════════════════════╗`);
      console.log(`║  Family Tree for ${cattle.name || 'Unnamed'}`.padEnd(39) + `║`);
      console.log(`╚══════════════════════════════════════╝\n`);

      console.log(`📊 Subject: ${cattle.name || 'Unnamed'} (${cattle.ear_tag})`);
      console.log(`   Gender: ${cattle.gender}`);
      console.log(`   DOB: ${new Date(cattle.date_of_birth).toLocaleDateString()}\n`);

      // Get parents
      if (cattle.mother_id) {
        db.get('SELECT * FROM cattle WHERE id = ?', [cattle.mother_id], (err, mother) => {
          console.log(`👩 Mother: ${mother.name} (${mother.ear_tag})`);
        });
      }
      if (cattle.father_id) {
        db.get('SELECT * FROM cattle WHERE id = ?', [cattle.father_id], (err, father) => {
          console.log(`👨 Father: ${father.name} (${father.ear_tag})`);
        });
      }

      // Get children
      db.all(
        'SELECT * FROM cattle WHERE mother_id = ? OR father_id = ? ORDER BY date_of_birth',
        [id, id],
        (err, children) => {
          if (children && children.length > 0) {
            console.log(`\n👶 Offspring (${children.length}):`);
            children.forEach(child => {
              console.log(`   • ${child.name || 'Unnamed'} (${child.ear_tag}) - ${child.gender}`);
            });
          }
          console.log('');
          db.close();
          resolve();
        }
      );
    });
  });
}

async function backup() {
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
  const backupName = `cattle-backup-${timestamp}.db`;
  const backupPath = path.join(__dirname, backupName);

  try {
    fs.copyFileSync(DB_PATH, backupPath);
    console.log(`\n✅ Backup created: ${backupName}`);
    console.log(`   Location: ${backupPath}\n`);
  } catch (err) {
    console.log(`\n❌ Backup failed: ${err.message}\n`);
  }
}

async function exportJSON() {
  const db = await connect();
  
  return new Promise((resolve) => {
    db.all('SELECT * FROM cattle ORDER BY id', (err, cattle) => {
      const exportName = `cattle-export-${new Date().toISOString().split('T')[0]}.json`;
      const exportPath = path.join(__dirname, exportName);
      
      fs.writeFileSync(exportPath, JSON.stringify(cattle, null, 2));
      console.log(`\n✅ Export created: ${exportName}`);
      console.log(`   Location: ${exportPath}`);
      console.log(`   Records: ${cattle.length}\n`);
      
      db.close();
      resolve();
    });
  });
}

async function generations() {
  const db = await connect();
  
  return new Promise((resolve) => {
    db.all('SELECT * FROM cattle', (err, cattle) => {
      const getGeneration = (c) => {
        if (!c.mother_id && !c.father_id) return 1;
        return 1 + Math.max(
          cattle.find(x => x.id === c.mother_id)?.generation || 0,
          cattle.find(x => x.id === c.father_id)?.generation || 0
        );
      };

      cattle.forEach(c => c.generation = getGeneration(c));

      console.log('\n📊 Generation Distribution:\n');
      
      for (let gen = 1; gen <= Math.max(...cattle.map(c => c.generation)); gen++) {
        const count = cattle.filter(c => c.generation === gen).length;
        const names = cattle
          .filter(c => c.generation === gen)
          .map(c => c.name || c.ear_tag)
          .slice(0, 5)
          .join(', ');
        
        console.log(`  Generation ${gen}: ${count} cattle`);
        console.log(`    ${names}${count > 5 ? '...' : ''}\n`);
      }

      db.close();
      resolve();
    });
  });
}

// Main execution
const command = process.argv[2];
const arg = process.argv[3];

(async () => {
  try {
    switch (command) {
      case 'stats':
        await stats();
        break;
      case 'list':
        await list();
        break;
      case 'tree':
        await tree(parseInt(arg));
        break;
      case 'backup':
        await backup();
        break;
      case 'export':
        await exportJSON();
        break;
      case 'generations':
        await generations();
        break;
      case 'help':
      default:
        showHelp();
    }
  } catch (error) {
    console.error('Error:', error.message);
  }
})();
