# 🏗️ Architecture - Cattle Family Tree

## System Overview

```
┌─────────────────────────────────────────────────────────────┐
│                     Web Browser                              │
│           (HTML5/CSS3/JavaScript Frontend)                   │
└──────────────────────────┬──────────────────────────────────┘
                           │ HTTP REST API
                           ▼
┌─────────────────────────────────────────────────────────────┐
│                    Express.js Server                         │
│              (Node.js Backend / API Layer)                   │
│  ┌────────────────────────────────────────────────────────┐  │
│  │  Routes:                                                │  │
│  │  GET    /api/cattle         → List all cattle          │  │
│  │  GET    /api/cattle/:id     → Get single cattle        │  │
│  │  GET    /api/cattle/:id/family → Get family tree       │  │
│  │  POST   /api/cattle         → Add new cattle           │  │
│  │  PUT    /api/cattle/:id     → Update cattle            │  │
│  │  DELETE /api/cattle/:id     → Delete cattle            │  │
│  └────────────────────────────────────────────────────────┘  │
└──────────────────────────┬──────────────────────────────────┘
                           │ SQL Queries
                           ▼
┌─────────────────────────────────────────────────────────────┐
│                   SQLite Database                            │
│                    (cattle.db)                               │
│  ┌────────────────────────────────────────────────────────┐  │
│  │ CATTLE TABLE:                                           │  │
│  │  ┌─────────────────────────────────────────────────┐   │  │
│  │  │ id (PK) │ ear_tag (UK) │ name │ dob │ color │  │   │  │
│  │  │ gender  │ mother_id(FK)│ father_id(FK)       │  │   │  │
│  │  │ created_at                                      │  │   │  │
│  │  └─────────────────────────────────────────────────┘   │  │
│  └────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
```

---

## Component Structure

### 1. Frontend Layer (`public/index.html`)

**Technologies:** HTML5, CSS3, Vanilla JavaScript

**Components:**
- **Header** - Branding and title
- **Main Layout** - Two-column responsive grid
  - **Left Panel**: Cattle management form and list
  - **Right Panel**: Family tree visualization
- **Statistics Cards** - Total cattle count and generations
- **Forms**:
  - Add Cattle Form
  - Edit Cattle Form
- **UI Elements**:
  - Cattle list with clickable items
  - Family tree visualization
  - Messages and alerts
  - Skin color preview circles

**Key Features:**
- Real-time form validation
- Dynamic select dropdowns (parents)
- Color picker for skin color
- Date picker with max date validation
- Responsive design (mobile-friendly)

---

### 2. Backend Layer (`server.js`)

**Technologies:** Node.js, Express.js, SQLite3

**Modules:**
```javascript
const express = require('express');
const sqlite3 = require('sqlite3');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');
```

**Key Functions:**

#### Database Initialization
```javascript
initializeDatabase()
├─ Creates cattle table if not exists
├─ Sets up all columns and constraints
└─ Initializes foreign key relationships
```

#### API Routes

**Read Operations:**
- `GET /api/cattle` - Fetch all cattle
- `GET /api/cattle/:id` - Fetch single cattle
- `GET /api/cattle/:id/family` - Complex query with relations

**Write Operations:**
- `POST /api/cattle` - Insert new cattle
- `PUT /api/cattle/:id` - Update existing cattle
- `DELETE /api/cattle/:id` - Remove cattle

#### Middleware
```javascript
app.use(cors());                      // Enable cross-origin requests
app.use(bodyParser.json());           // Parse JSON bodies
app.use(express.static('./public'));  // Serve static files
```

---

### 3. Database Layer (`cattle.db`)

**Technology:** SQLite3 (file-based database)

**Schema:**

```sql
CREATE TABLE cattle (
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
);
```

**Pointer System (Family Tree):**
```
Cattle Row:
┌──────────────────────────────────┐
│ id: 5                            │
│ name: Bessie                     │
│ mother_id: 1 ──┐               │
│ father_id: 2 ──┼─→ Points to   │
└──────────────────────────────────┘
                 │
                 ├──→ Cattle id=1 (Mother)
                 └──→ Cattle id=2 (Father)

Children Query:
SELECT * FROM cattle WHERE mother_id=5 OR father_id=5
```

---

## Data Flow

### Adding New Cattle

```
User Input (Form)
       ↓
Client-side Validation
       ↓
JavaScript (addCattle function)
       ↓
POST /api/cattle (JSON)
       ↓
Express Route Handler
       ↓
Backend Validation
       ↓
SQL INSERT Query
       ↓
SQLite Database
       ↓
Response with new ID
       ↓
Frontend Update:
├─ Reload cattle list
├─ Update parent dropdowns
├─ Show success message
└─ Clear form
```

### Viewing Family Tree

```
User clicks cattle
       ↓
selectCattle() function
       ↓
GET /api/cattle/:id (details)
       ↓
GET /api/cattle/:id/family (relations)
       ↓
Backend Queries:
├─ SELECT * FROM cattle WHERE id=:id
├─ SELECT * FROM cattle WHERE id=mother_id
├─ SELECT * FROM cattle WHERE id=father_id
└─ SELECT * FROM cattle WHERE mother_id=:id OR father_id=:id
       ↓
Combine results with mother, father, children
       ↓
Return JSON response
       ↓
Frontend Renders:
├─ Current cattle info
├─ Parents block
├─ Children block
└─ Edit form
```

---

## Key Design Patterns

### 1. Pointer-Based Relations
Instead of storing full object data, we use:
- `mother_id` - points to mother's cattle record
- `father_id` - points to father's cattle record

**Benefits:**
- No data duplication
- Easy updates (change parent = change one field)
- Supports multi-generation queries
- Prevents circular references

### 2. RESTful API
```
Resource: /api/cattle
├── GET      - Retrieve
├── POST     - Create
├── PUT      - Update
└── DELETE   - Delete
```

### 3. Separation of Concerns
```
Frontend (HTML/CSS/JS)
     ↕ (API calls)
Backend (Express/Node)
     ↕ (SQL queries)
Database (SQLite)
```

### 4. Lazy Loading
Parent/child data loaded on-demand:
```javascript
// When user clicks a cattle
loadFamilyTree(id)  // Fetches relations
  ├─ /api/cattle/:id/family
  └─ Builds complete family structure
```

---

## Foreign Key Relationships

### Parent-Child Relationship

```
Daisy (id=1, Female)
   │
   ├─ mother_id: null
   └─ father_id: null

Bessie (id=5, Female)
   │
   ├─ mother_id: 1  ──→ Points to Daisy
   └─ father_id: 2  ──→ Points to Thunder

Children Query:
SELECT * FROM cattle WHERE mother_id=1
Result: Bessie, Duke, ...
```

---

## Performance Considerations

### Indexing
Primary keys automatically indexed by SQLite:
- `id` - Quick single record lookup
- `ear_tag` - UNIQUE constraint provides index

**Recommendation for large datasets:**
```sql
CREATE INDEX idx_mother_id ON cattle(mother_id);
CREATE INDEX idx_father_id ON cattle(father_id);
CREATE INDEX idx_gender ON cattle(gender);
```

### Query Optimization

**Get family tree efficiently:**
```javascript
// Single query could be optimized to:
// 1. Get cattle
// 2. Get mother (if mother_id)
// 3. Get father (if father_id)
// 4. Get children (one query with OR)
```

### Expected Performance
- **1,000 cattle**: < 100ms per query
- **10,000 cattle**: < 500ms per query
- **100,000+ cattle**: Consider PostgreSQL

---

## Security Architecture

### Input Validation
```javascript
// Backend validation on every endpoint
├─ Check required fields
├─ Validate data types
├─ Verify ear_tag uniqueness
└─ Validate date formats
```

### SQL Injection Prevention
```javascript
// Using parameterized queries
db.run('INSERT INTO cattle (ear_tag) VALUES (?)', [userInput]);
// NOT: 'INSERT INTO cattle (ear_tag) VALUES (' + userInput + ')'
```

### CORS Configuration
```javascript
app.use(cors());  // Configured for development
// For production: specify allowed origins
app.use(cors({
  origin: 'https://yourdomain.com'
}));
```

---

## File Organization

```
cattle-family-tree/
├── server.js              // Main Express server
├── package.json           // Dependencies
├── cattle.db              // SQLite database (created at runtime)
├── load-sample-data.js    // Sample data script
├── public/
│   └── index.html        // Frontend UI
├── README.md             // Full documentation
├── QUICKSTART.md         // Getting started guide
├── ARCHITECTURE.md       // This file
├── .gitignore           // Git ignore rules
└── .env.example         // Environment config template
```

---

## Deployment Architecture

### Local Development
```
npm start → http://localhost:3000
│
├─ Server runs locally
├─ Database on local disk
└─ No external dependencies
```

### Production Considerations
```
Running on a Server:
├─ Use process manager (PM2, forever)
├─ Add authentication
├─ HTTPS with SSL certificate
├─ Regular database backups
├─ Monitor server resources
└─ Consider database migration to PostgreSQL
```

---

## Extension Points

### Future Enhancements

1. **Authentication**
   - Add user accounts
   - Role-based access control
   - Change password functionality

2. **Advanced Queries**
   - Search and filter
   - Sort by multiple fields
   - Export to CSV/PDF

3. **Visualization**
   - Pedigree chart rendering
   - Interactive family tree diagram
   - Genetic relationship calculator

4. **Integrations**
   - Webhook notifications
   - Third-party breeding software
   - Health records system

5. **Scaling**
   - Switch to PostgreSQL
   - Add caching layer (Redis)
   - Load balancing
   - Database replication

---

## Conclusion

The Cattle Family Tree application uses a classic three-tier architecture:
- **Frontend**: Interactive web interface
- **Backend**: RESTful API
- **Database**: Relational data with foreign keys

The pointer-based family tree system efficiently represents complex genealogical relationships while maintaining data integrity and performance.
