# 🐄 Features Guide - Cattle Family Tree

A comprehensive overview of all features and how to use them.

## 🎯 Core Features

### 1. Add New Cattle

**Location:** Left panel - "Cattle Management" section

**Required Fields:**
- **Ear Tag** (ID) - Unique identifier for the cattle
  - Format: Text/numbers (e.g., `BW-2024-001`)
  - Must be unique in the system
  - Used as secondary key for queries

- **Date of Birth** - When the cattle was born
  - Format: YYYY-MM-DD
  - Cannot be in the future
  - Used for age calculations

- **Skin Color** - Visual identification
  - Selected via color picker
  - Displayed as colored circle in list
  - Stored as hex color code

- **Gender** - Biological sex
  - Female or Male
  - Used to populate parent dropdowns
  - Important for breeding records

**Optional Fields:**
- **Name** - Display name or nickname
  - If empty, ear tag is used as display name

- **Mother** - Female parent
  - Only females can be mothers
  - Establishes parent-child relationship
  - Can be added/changed later

- **Father** - Male parent
  - Only males can be fathers
  - Establishes parent-child relationship
  - Can be added/changed later

**How to Add:**
1. Fill form with cattle details
2. Click "Add Cattle" button
3. See success message
4. Cattle appears in list immediately
5. Parents dropdowns update automatically

---

### 2. Cattle List

**Location:** Left panel, below the form

**Features:**
- **Display:** All cattle sorted by newest first
- **Information shown:**
  - Cattle name
  - Ear tag (ID)
  - Date of birth
  - Gender
  - Skin color (visual circle)

**Interactions:**
- **Click any cattle:** Select it to view family tree
- **Search:** Filter by typing in list (manual via browser find: Ctrl+F)

**Example Display:**
```
┌─────────────────────────────┐
│ Bessie                      │
│ ID: BW-2018-001             │
│ DOB: 6/12/2018 | Gender: F  │
│ ● (brown color circle)      │
└─────────────────────────────┘
```

---

### 3. Family Tree View

**Location:** Right panel - "Family Tree View" section

**Shows:**
- **Current Cattle Info**
  - Name and ear tag
  - Date of birth
  - Gender
  - Skin color preview

- **Parents Section**
  - Mother name (if recorded)
  - Father name (if recorded)
  - Shows as arrow connection

- **Offspring Section**
  - List of all children
  - Count of offspring
  - Each child's name, ear tag, and gender
  - Shows as arrow connections

**Example Structure:**
```
┌─────────────────────────┐
│ Bessie (BW-2018-001)   │
│ Female, Born: 6/12/18  │
│                         │
│ Parents:                │
│ → Mother: Daisy        │
│ → Father: Thunder      │
│                         │
│ Offspring (2):          │
│ → Princess (Female)    │
│ → Prince (Male)        │
└─────────────────────────┘
```

---

### 4. Edit Cattle

**Location:** Right panel - "Edit Cattle" section (appears when cattle selected)

**Fields Editable:**
- Name
- Date of birth
- Skin color
- Gender
- Mother
- Father

**Operations:**
- **Save Changes:** Update all cattle information
- **Delete:** Remove cattle permanently (with confirmation)
- **Cancel:** Close edit section without saving

**Note:** Ear tag cannot be edited after creation (it's the unique identifier)

---

### 5. Delete Cattle

**How to Delete:**
1. Click cattle in list to select
2. Scroll to "Edit Cattle" section
3. Click "Delete" button
4. Confirm deletion in dialog
5. Cattle is removed from system

**Important:** 
- Deletion is permanent
- Cannot undo deletion
- Consider it carefully for breeding records

---

## 📊 Statistics

**Location:** Left panel, above the form

**Shows Two Cards:**

### Total Cattle
- Count of all cattle in the system
- Updates in real-time when adding/deleting

### Generations
- Calculated based on parent-child relationships
- Generation 1: Cattle with no parents
- Generation 2: Children of Gen 1
- Generation 3+: Continues down
- Shows the deepest generation in the tree

**Example:**
```
Generation 1: Daisy (no parents)
Generation 2: Bessie (child of Daisy)
Generation 3: Princess (child of Bessie)
Current max generation: 3
```

---

## 🔗 Family Relationships

### Parent-Child Pointers

**How Relationships Work:**
```
When you add cattle:
  Cattle A
  └─ mother_id = 1 (points to Cattle 1)
  └─ father_id = 2 (points to Cattle 2)

The system uses database pointers:
  mother_id: null ──→ No mother recorded
  mother_id: 1 ────→ Points to cattle with id=1
  father_id: 2 ────→ Points to cattle with id=2
```

**Benefits:**
- No data duplication
- Changes to parent automatically reflect for all children
- Efficient multi-generation queries
- Prevents inconsistent data

---

## 🎨 User Interface Elements

### Color Coding
- **Purple gradient header** - Branding/title
- **Blue accents** (#667eea) - Primary color for highlights
- **Green buttons** - Action/success operations
- **Red buttons** - Danger/delete operations
- **Gray buttons** - Secondary/cancel operations

### Responsive Design
- **Desktop** - Two-column layout (left form, right tree)
- **Tablet** - Stacked layout may appear
- **Mobile** - Single column, scrollable

### Alerts & Messages
- **Green message** - Success (action completed)
- **Red message** - Error (something went wrong)
- Auto-dismiss after 4 seconds
- Appear at top of left panel

### Forms
- Required fields marked with * (asterisk)
- Color picker for skin color
- Date picker with max date validation
- Dropdown selects for parents
- Text inputs for other fields
- Reset button clears all fields

---

## 🛠️ Advanced Features

### Database Management

**Command:** `node db-manage.js <command>`

#### Statistics
```bash
node db-manage.js stats
# Shows:
# - Total cattle count
# - Gender distribution
# - Cattle with parents/children
# - Database size
```

#### List All Cattle
```bash
node db-manage.js list
# Shows formatted table with all cattle details
```

#### View Family Tree (CLI)
```bash
node db-manage.js tree 5
# Shows family tree for cattle ID 5
# Displays parents and offspring
```

#### Backup Database
```bash
node db-manage.js backup
# Creates timestamped backup copy of database
# Format: cattle-backup-YYYY-MM-DD-HH-MM-SS.db
```

#### Export Data
```bash
node db-manage.js export
# Exports all cattle as JSON file
# Format: cattle-export-YYYY-MM-DD.json
```

#### View Generations
```bash
node db-manage.js generations
# Shows all cattle organized by generation
```

---

### API Usage

**Base URL:** `http://localhost:3000/api`

#### Get All Cattle
```bash
curl http://localhost:3000/api/cattle
# Returns: Array of all cattle objects
```

#### Get Single Cattle
```bash
curl http://localhost:3000/api/cattle/1
# Returns: Single cattle object
```

#### Get Family Tree
```bash
curl http://localhost:3000/api/cattle/1/family
# Returns: Cattle with mother, father, and children objects
```

#### Add New Cattle
```bash
curl -X POST http://localhost:3000/api/cattle \
  -H "Content-Type: application/json" \
  -d '{
    "ear_tag": "BW-2024-001",
    "name": "Bessie",
    "date_of_birth": "2024-01-15",
    "skin_color": "#8B4513",
    "gender": "Female",
    "mother_id": 1,
    "father_id": 2
  }'
# Returns: {id: <new_id>, message: "..."}
```

#### Update Cattle
```bash
curl -X PUT http://localhost:3000/api/cattle/1 \
  -H "Content-Type: application/json" \
  -d '{
    "name": "New Name",
    "mother_id": null
  }'
# Returns: {message: "..."}
```

#### Delete Cattle
```bash
curl -X DELETE http://localhost:3000/api/cattle/1
# Returns: {message: "..."}
```

---

## 📋 Usage Workflows

### Workflow 1: Adding a Single Animal

**Scenario:** You have a new calf born

1. Click "Add Cattle" form
2. Enter ear tag: `BW-2024-050`
3. Enter name: `Bessie`
4. Select date of birth: `2024-12-10`
5. Pick skin color: Brown
6. Select gender: Female
7. Leave parents empty (can add later)
8. Click "Add Cattle"
9. See success message ✅

---

### Workflow 2: Building a Family Tree

**Scenario:** You want to record 3 generations

**Step 1: Add Generation 1 (Ancestors)**
- Add Daisy (Female, no parents)
- Add Thunder (Male, no parents)

**Step 2: Add Generation 2 (Offspring)**
- Add Bessie
  - Mother: Select "Daisy"
  - Father: Select "Thunder"
- Add Duke
  - Mother: Select "Daisy"
  - Father: Select "Thunder"

**Step 3: Add Generation 3 (Grandchildren)**
- Add Princess
  - Mother: Select "Bessie"
  - Father: Select other male

**Result:** Click "Bessie" to see:
- Parents: Daisy & Thunder
- Children: Princess & (others)

---

### Workflow 3: Tracking Breeding Results

**Scenario:** Monitor offspring from a breeding pair

1. Record male and female cattle
2. Record any offspring with both parents
3. Click offspring to see parents
4. Click parents to see all their children
5. Use statistics to track generation growth

---

## 💡 Tips & Best Practices

### Data Entry
- **Ear Tags:** Use consistent format (e.g., `FARM-YEAR-NUMBER`)
- **Names:** Use descriptive names for easy identification
- **Colors:** Be consistent with color selection for breed identification
- **Dates:** Double-check dates to maintain accurate records

### Organization
- **Naming Convention:** `BW-2024-001` (Farm code-Year-Number)
- **Regular Backups:** Use `db-manage.js backup` monthly
- **Data Validation:** Check for missing parent information

### Performance
- System handles 10,000+ cattle efficiently
- Parent/child lookups are instant
- Multi-generation queries complete in milliseconds

---

## 🔄 Data Flow

### Adding Cattle Flow:
```
User Form Input
       ↓
Validation (Browser)
       ↓
POST /api/cattle
       ↓
Server Validation
       ↓
Database INSERT
       ↓
Success Response
       ↓
Update UI (List, Parents, Stats)
```

### Viewing Family Tree Flow:
```
Click Cattle
       ↓
GET /api/cattle/:id
       ↓
GET /api/cattle/:id/family
       ↓
Database Queries:
├─ Current cattle
├─ Mother (if exists)
├─ Father (if exists)
└─ All children
       ↓
Render Family Tree Display
```

---

## ⚙️ Configuration

### Environment Variables (.env.example)
- PORT - Server port (default: 3000)
- DATABASE_PATH - Database file location
- NODE_ENV - development/production
- CORS_ORIGIN - Allowed origins

### Database Configuration
- Located in: `cattle.db`
- Auto-created on first run
- Stores all cattle records with relationships

---

## 📱 Mobile Experience

**Responsive Design Features:**
- Touch-friendly buttons and inputs
- Scrollable panels on small screens
- Readable fonts at all sizes
- Color-coded sections for quick scanning

**Best Viewed On:**
- Desktop browsers (1024px+)
- Tablets in portrait (768px+)
- Mobile phones in portrait

---

## 🚀 Performance Tips

1. **Backups:** Regular backups prevent data loss
2. **Cleanup:** Delete test/duplicate records occasionally
3. **Updates:** Keep server running for instant access
4. **Exports:** Use JSON export for archival

---

## ✅ Feature Checklist

- ✅ Add cattle with all required fields
- ✅ View complete family trees
- ✅ Edit cattle information
- ✅ Delete cattle records
- ✅ View statistics (count, generations)
- ✅ Pointer-based parent-child relationships
- ✅ RESTful API access
- ✅ Database management tools
- ✅ Data export functionality
- ✅ Responsive mobile interface

---

Enjoy managing your cattle family tree! 🐄🌳
