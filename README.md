# 🐄 Cattle Family Tree - Self-Hosted Application

A complete web application for managing and visualizing cattle breeding genealogy with a local SQLite database.

## Features

✅ **Self-Hosted Database** - SQLite database stored locally (`cattle.db`)
✅ **Cattle Management** - Add, edit, and delete cattle records
✅ **Family Tree Visualization** - View parent-child relationships with pointers
✅ **Comprehensive Data** - Track:
   - Primary Key: Auto-incrementing ID
   - Secondary Key: Ear Tag (unique identifier)
   - Date of Birth
   - Skin Color (visual preview)
   - Gender
   - Parent relationships (mother/father pointers)

✅ **Statistics** - Display total cattle count and generations
✅ **Responsive Design** - Works on desktop and mobile devices
✅ **Real-time Updates** - Instant UI updates when adding/editing data

## Project Structure

```
cattle-family-tree/
├── package.json              # Node.js dependencies
├── server.js                 # Express backend & API
├── cattle.db                 # SQLite database (auto-created)
├── public/
│   └── index.html           # Frontend UI (HTML/CSS/JavaScript)
└── README.md                # This file
```

## Technology Stack

- **Backend**: Node.js, Express.js
- **Database**: SQLite3
- **Frontend**: HTML5, CSS3, JavaScript (Vanilla)
- **API**: RESTful endpoints

## Installation

### Prerequisites
- Node.js (v14 or higher)
- npm

### Setup Steps

1. **Clone or navigate to the project directory:**
   ```bash
   cd cattle-family-tree
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the server:**
   ```bash
   npm start
   ```

4. **Access the application:**
   - Open your browser to `http://localhost:3000`
   - You should see the Cattle Family Tree interface

## Usage Guide

### Adding a New Cattle

1. Fill in the **Cattle Management** form on the left:
   - **Ear Tag** (ID) - Required, must be unique (e.g., `BW-2024-001`)
   - **Name** - Optional display name
   - **Date of Birth** - Required
   - **Skin Color** - Required (use color picker)
   - **Gender** - Required (Female/Male)
   - **Mother** - Optional (select from female cattle)
   - **Father** - Optional (select from male cattle)

2. Click **"Add Cattle"** button

3. The new cattle will appear in the **Cattle List** immediately

### Viewing Family Tree

1. Click on any cattle in the **Cattle List**
2. The **Family Tree View** (right panel) will show:
   - **Current cattle info** (name, ear tag, DOB, skin color, gender)
   - **Parents** - Mother and Father (if recorded)
   - **Offspring** - All children with count

### Editing Cattle

1. Click on a cattle to select it
2. The **Edit Cattle** section appears below the family tree
3. Modify the fields as needed
4. Click **"Save Changes"** to update

### Deleting Cattle

1. Select a cattle
2. Click the **"Delete"** button in the Edit section
3. Confirm the deletion

## Database Schema

### Cattle Table

```sql
CREATE TABLE cattle (
  id INTEGER PRIMARY KEY AUTOINCREMENT,           -- Auto-incrementing primary key
  ear_tag TEXT UNIQUE NOT NULL,                   -- Secondary key (unique ear tag)
  name TEXT NOT NULL,                             -- Cattle name
  date_of_birth TEXT NOT NULL,                    -- DOB
  skin_color TEXT NOT NULL,                       -- Hex color code
  mother_id INTEGER,                              -- Pointer to mother (foreign key)
  father_id INTEGER,                              -- Pointer to father (foreign key)
  gender TEXT NOT NULL,                           -- Female or Male
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP   -- Creation timestamp
);
```

## API Endpoints

### GET `/api/cattle`
- Get all cattle records
- Returns: Array of cattle objects

### GET `/api/cattle/:id`
- Get a specific cattle by ID
- Returns: Single cattle object

### GET `/api/cattle/:id/family`
- Get complete family tree for a cattle (parents + children)
- Returns: Cattle object with mother, father, and children arrays

### POST `/api/cattle`
- Add a new cattle
- Body: `{ ear_tag, name, date_of_birth, skin_color, gender, mother_id?, father_id? }`
- Returns: Created cattle ID

### PUT `/api/cattle/:id`
- Update cattle information
- Body: `{ name, date_of_birth, skin_color, gender, mother_id?, father_id? }`
- Returns: Success message

### DELETE `/api/cattle/:id`
- Delete a cattle record
- Returns: Success message

## Example Data

To test the application, here's example data you can add:

**Generation 1 (Ancestral Cattle):**
- Ear Tag: `BW-2020-001`, Name: Daisy, DOB: 2020-01-15, Gender: Female, Color: Brown
- Ear Tag: `BW-2020-002`, Name: Bull, DOB: 2020-02-20, Gender: Male, Color: Black

**Generation 2 (Offspring):**
- Ear Tag: `BW-2022-001`, Name: Bessie, DOB: 2022-05-10, Gender: Female, Color: Brown
  - Mother: BW-2020-001 (Daisy), Father: BW-2020-002 (Bull)

**Generation 3:**
- Ear Tag: `BW-2024-001`, Name: Princess, DOB: 2024-03-01, Gender: Female, Color: Light Brown
  - Mother: BW-2022-001 (Bessie)

## File Storage

- **Database**: `cattle.db` - SQLite database file (auto-created in root directory)
- **Backups**: Consider backing up `cattle.db` regularly for data protection
- **Data Location**: All cattle data is stored locally - no cloud sync

## Performance Notes

- Optimized for up to 10,000+ cattle records
- Instant parent-child relationship lookups using pointer system
- Efficient generation calculation
- Responsive UI with minimal data transfer

## Security Considerations

- Run on trusted networks only
- No authentication built-in (add if needed for production)
- Input validation on backend
- SQL injection protection via parameterized queries

## Troubleshooting

### Server won't start
```bash
# Check if port 3000 is in use
lsof -i :3000
# Kill the process if needed
kill -9 <PID>
```

### Database errors
- Delete `cattle.db` and restart to reset database
- Check file permissions in the directory

### Frontend not loading
- Clear browser cache (Ctrl+Shift+Delete)
- Verify server is running (`npm start`)
- Check console (F12) for JavaScript errors

## Future Enhancements

- 📊 Advanced genealogy graphs
- 🔍 Search and filter functionality
- 📱 Mobile app version
- 🔐 User authentication & multi-user support
- 📤 Data export (CSV, PDF)
- 📥 Bulk import from CSV
- 🎯 Breeding recommendations based on genetics
- 📸 Photo gallery for each cattle
- 🏆 Health records and vaccinations tracking

## License

This project is free to use and modify for personal and commercial purposes.

## Support

For issues or questions, check:
1. Browser console for JavaScript errors
2. Node.js console for server errors
3. Database file exists and is readable

## Author

Created with ❤️ for cattle breeders and farmers

---

**Happy Breeding! 🐄**