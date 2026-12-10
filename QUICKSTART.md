# 🚀 Quick Start Guide - Cattle Family Tree

Get your cattle family tree running in 2 minutes!

## ⚡ Fast Setup

### 1. Prerequisites
Make sure you have Node.js installed:
```bash
node --version    # Should be v14 or higher
npm --version     # Should be v6 or higher
```

[Download Node.js](https://nodejs.org/) if needed.

### 2. Install & Run
```bash
# Navigate to project directory
cd cattle-family-tree

# Install dependencies
npm install

# Start the server
npm start
```

You should see:
```
Cattle Family Tree server running at http://localhost:3000
Connected to SQLite database
Cattle table ready
```

### 3. Open in Browser
Visit: **http://localhost:3000**

You should see the purple Cattle Family Tree interface!

---

## 📊 Load Sample Data (Optional)

To test with pre-loaded cattle:

```bash
node load-sample-data.js
```

This loads 14 cattle across 4 generations with family relationships.

---

## 🎯 First Steps

### Adding Your First Cattle

1. **Look at the left panel** - "Cattle Management"
2. **Fill in the form:**
   - **Ear Tag**: Type something like `BW-2024-001`
   - **Name**: Optional - e.g., "Bessie"
   - **Date of Birth**: Pick today or earlier
   - **Skin Color**: Click the color box
   - **Gender**: Select Female or Male
   - **Parents**: Skip for now (optional)

3. **Click "Add Cattle"** - Done! 🐄

### Viewing Family Tree

1. Click on a cattle in the list
2. See the family tree on the right panel
3. View parents and children relationships

### Editing & Deleting

1. Click a cattle to select it
2. Edit section appears below the tree
3. Modify fields and click "Save Changes"
4. Or click "Delete" to remove

---

## 🗄️ Database Location

Your data is stored in: **`cattle.db`**

This is a SQLite database file in your project folder. It's automatically created on first run.

**To reset everything:**
```bash
rm cattle.db
npm start
```

---

## 🔗 Web Interface Features

### Left Panel - Cattle Management
- ✅ Add new cattle with all details
- 📋 List of all cattle with quick preview
- 📊 Statistics (total count, generations)
- ✏️ Edit existing cattle

### Right Panel - Family Tree View
- 👨‍👩‍👧 View complete family relationships
- 👪 See parents and children
- 🔄 Pointers connecting family members
- 📈 Track breeding lineage

---

## 🛠️ Stopping the Server

Press **Ctrl+C** in your terminal to stop the server.

---

## 🌐 API Endpoints (Advanced)

For developers who want to use the API directly:

```bash
# Get all cattle
curl http://localhost:3000/api/cattle

# Get cattle by ID
curl http://localhost:3000/api/cattle/1

# Get family tree for cattle
curl http://localhost:3000/api/cattle/1/family

# Add cattle (POST)
curl -X POST http://localhost:3000/api/cattle \
  -H "Content-Type: application/json" \
  -d '{
    "ear_tag": "BW-2024-001",
    "name": "Bessie",
    "date_of_birth": "2024-01-15",
    "skin_color": "#8B4513",
    "gender": "Female"
  }'
```

---

## ❓ Troubleshooting

### "Port 3000 is already in use"
```bash
# Find what's using port 3000
lsof -i :3000

# Kill that process (note the PID)
kill -9 <PID>

# Then try npm start again
```

### "Cannot find module..."
```bash
# Reinstall dependencies
npm install
```

### "Database locked"
The database might be in use. Make sure:
1. Only one server instance is running
2. No other process is accessing `cattle.db`

---

## 📚 More Information

For complete documentation: See **README.md**

---

## 🎓 Example Workflow

```
1. Start server
   npm start

2. Open browser
   http://localhost:3000

3. Add first female cattle
   - Ear Tag: BW-2020-001
   - Name: Daisy
   - Gender: Female

4. Add first male cattle
   - Ear Tag: BW-2020-002
   - Name: Bull
   - Gender: Male

5. Add offspring
   - Ear Tag: BW-2022-001
   - Name: Bessie
   - Gender: Female
   - Mother: Select Daisy
   - Father: Select Bull

6. Click Bessie in list
   See family tree with Daisy and Bull as parents!

7. Add more cattle to build your family tree
```

---

## 💡 Tips

- **Ear Tag** must be unique for each cattle
- **Color preview** appears in the list next to each cattle
- **Date of Birth** cannot be in the future
- **Parents optional** - add them later when you know the relationships
- **Real-time updates** - no need to refresh the page

---

## 🚀 Ready to Go!

You now have a fully functional self-hosted cattle family tree system!

**Questions?** Check the full README.md for detailed API documentation and advanced features.

**Happy Breeding! 🐄**
