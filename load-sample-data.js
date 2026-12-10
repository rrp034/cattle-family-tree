#!/usr/bin/env node

/**
 * Sample data loader for Cattle Family Tree
 * Run this script to populate the database with example cattle data
 * 
 * Usage: node load-sample-data.js
 */

const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const db = new sqlite3.Database(path.join(__dirname, 'cattle.db'));

const sampleData = [
  // Generation 1 - Ancestors
  {
    ear_tag: 'BW-2015-001',
    name: 'Daisy',
    date_of_birth: '2015-03-15',
    skin_color: '#8B4513',
    gender: 'Female',
    mother_id: null,
    father_id: null
  },
  {
    ear_tag: 'BW-2015-002',
    name: 'Thunder',
    date_of_birth: '2015-05-20',
    skin_color: '#000000',
    gender: 'Male',
    mother_id: null,
    father_id: null
  },
  {
    ear_tag: 'BW-2016-001',
    name: 'Queen',
    date_of_birth: '2016-02-10',
    skin_color: '#CD853F',
    gender: 'Female',
    mother_id: null,
    father_id: null
  },
  {
    ear_tag: 'BW-2016-002',
    name: 'King',
    date_of_birth: '2016-04-25',
    skin_color: '#654321',
    gender: 'Male',
    mother_id: null,
    father_id: null
  },

  // Generation 2 - Offspring of Gen 1
  {
    ear_tag: 'BW-2018-001',
    name: 'Bessie',
    date_of_birth: '2018-06-12',
    skin_color: '#8B4513',
    gender: 'Female',
    mother_id: 1,
    father_id: 2
  },
  {
    ear_tag: 'BW-2018-002',
    name: 'Duke',
    date_of_birth: '2018-07-05',
    skin_color: '#654321',
    gender: 'Male',
    mother_id: 1,
    father_id: 2
  },
  {
    ear_tag: 'BW-2019-001',
    name: 'Goldie',
    date_of_birth: '2019-01-18',
    skin_color: '#DAA520',
    gender: 'Female',
    mother_id: 3,
    father_id: 4
  },
  {
    ear_tag: 'BW-2019-002',
    name: 'Major',
    date_of_birth: '2019-03-22',
    skin_color: '#8B4513',
    gender: 'Male',
    mother_id: 3,
    father_id: 4
  },

  // Generation 3 - Offspring of Gen 2
  {
    ear_tag: 'BW-2021-001',
    name: 'Princess',
    date_of_birth: '2021-05-10',
    skin_color: '#CD853F',
    gender: 'Female',
    mother_id: 5,
    father_id: 6
  },
  {
    ear_tag: 'BW-2021-002',
    name: 'Prince',
    date_of_birth: '2021-06-15',
    skin_color: '#654321',
    gender: 'Male',
    mother_id: 5,
    father_id: 6
  },
  {
    ear_tag: 'BW-2022-001',
    name: 'Ruby',
    date_of_birth: '2022-02-20',
    skin_color: '#A0522D',
    gender: 'Female',
    mother_id: 7,
    father_id: null
  },
  {
    ear_tag: 'BW-2022-002',
    name: 'Copper',
    date_of_birth: '2022-03-18',
    skin_color: '#CD853F',
    gender: 'Male',
    mother_id: 7,
    father_id: null
  },

  // Generation 4 - Latest generation
  {
    ear_tag: 'BW-2024-001',
    name: 'Sparkle',
    date_of_birth: '2024-04-01',
    skin_color: '#DEB887',
    gender: 'Female',
    mother_id: 9,
    father_id: null
  },
  {
    ear_tag: 'BW-2024-002',
    name: 'Sterling',
    date_of_birth: '2024-05-10',
    skin_color: '#8B4513',
    gender: 'Male',
    mother_id: 9,
    father_id: null
  }
];

console.log('Loading sample cattle data...\n');

db.serialize(() => {
  let count = 0;

  sampleData.forEach((cattle) => {
    db.run(
      `INSERT INTO cattle (ear_tag, name, date_of_birth, skin_color, gender, mother_id, father_id)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [
        cattle.ear_tag,
        cattle.name,
        cattle.date_of_birth,
        cattle.skin_color,
        cattle.gender,
        cattle.mother_id,
        cattle.father_id
      ],
      function(err) {
        if (err) {
          console.error(`Error adding ${cattle.ear_tag}:`, err.message);
        } else {
          console.log(`✓ Added: ${cattle.name} (${cattle.ear_tag})`);
          count++;
        }
      }
    );
  });

  db.all('SELECT COUNT(*) as count FROM cattle', (err, rows) => {
    console.log(`\n✅ Successfully loaded ${rows[0].count} cattle records!`);
    console.log('\nSample Family Tree Created:');
    console.log('├── Generation 1');
    console.log('│   ├── Daisy (Female)');
    console.log('│   ├── Thunder (Male)');
    console.log('│   ├── Queen (Female)');
    console.log('│   └── King (Male)');
    console.log('├── Generation 2');
    console.log('│   ├── Bessie (Daughter of Daisy & Thunder)');
    console.log('│   ├── Duke (Son of Daisy & Thunder)');
    console.log('│   ├── Goldie (Daughter of Queen & King)');
    console.log('│   └── Major (Son of Queen & King)');
    console.log('├── Generation 3');
    console.log('│   ├── Princess (Daughter of Bessie)');
    console.log('│   ├── Prince (Son of Bessie)');
    console.log('│   ├── Ruby (Daughter of Goldie)');
    console.log('│   └── Copper (Son of Goldie)');
    console.log('└── Generation 4');
    console.log('    ├── Sparkle (Daughter of Princess)');
    console.log('    └── Sterling (Son of Princess)');
    console.log('\nYou can now open http://localhost:3000 to view the family tree!');
    db.close();
  });
});
