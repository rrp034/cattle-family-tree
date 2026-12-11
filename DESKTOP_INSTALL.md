# 🐄 Installing Cattle Family Tree Desktop App

## For End Users (Installing the App)

### Windows Users
1. Download `Cattle Family Tree Setup 1.0.0.exe`
2. Double-click to run installer
3. Follow the installation wizard
4. Launch from Start Menu or Desktop shortcut
5. App opens automatically with empty database
6. Start adding your cattle!

### Mac Users
1. Download `Cattle Family Tree-1.0.0.dmg`
2. Double-click to open
3. Drag app to Applications folder
4. Launch from Applications folder
5. App opens automatically
6. Start adding your cattle!

### Linux Users (Ubuntu/Debian)
1. Download `Cattle Family Tree-1.0.0.AppImage` (easiest) OR `Cattle*.deb`

**Option A: AppImage (no installation needed)**
```bash
chmod +x Cattle\ Family\ Tree-1.0.0.AppImage
./Cattle\ Family\ Tree-1.0.0.AppImage
```

**Option B: Debian package**
```bash
sudo apt install ./Cattle*.deb
cattle-family-tree  # Run from terminal
```

**Note:** If running in a headless Linux environment (without a display), install these system libraries first:
```bash
sudo apt-get update
sudo apt-get install -y \
  libatk1.0-0t64 libatk-bridge2.0-0t64 \
  libgtk-3-0 libappindicator3-1 \
  libgbm1 libdrm2 libasound2t64 \
  libxkbcommon0 libxrandr2 libxinerama1 libxcursor1 libxcomposite1 \
  libxss1 libcups2 libnss3
```

Then start the app with a virtual display:
```bash
export DISPLAY=:99 Xvfb :99 -screen 0 1024x768x24 &
./Cattle\ Family\ Tree-1.0.0.AppImage
```

---

## For Developers (Building the App)

### Prerequisites
- Node.js v14+ (https://nodejs.org/)
- Git

**Linux-specific Prerequisites** (for development):
If running on headless Linux or in a container, install system libraries:
```bash
sudo apt-get update
sudo apt-get install -y \
  libatk1.0-0t64 libatk-bridge2.0-0t64 libgtk-3-0 libappindicator3-1 \
  libgbm1 libdrm2 libasound2t64 libxkbcommon0 libxrandr2 libxinerama1 \
  libxcursor1 libxcomposite1 libxss1 libcups2 libnss3 xvfb
```

### Quick Start

```bash
# Clone or navigate to project
cd cattle-family-tree

# Install dependencies
npm install

# Install and rebuild native modules for Electron
npm install --save-dev electron-rebuild
npx electron-rebuild

# Run in development mode (test it!)
npm run electron
```

**On headless Linux**, start the virtual display first:
```bash
export DISPLAY=:99
Xvfb :99 -screen 0 1024x768x24 > /dev/null 2>&1 &
npm run electron
```

Or use the provided startup script:
```bash
./start-electron.sh
```

### Build Installers

**Windows:**
```bash
npm run build-win
# Output: dist/Cattle Family Tree Setup 1.0.0.exe
```

**Mac:**
```bash
npm run build-mac
# Output: dist/Cattle Family Tree-1.0.0.dmg
```

**Linux:**
```bash
npm run build-linux
# Output: dist/Cattle Family Tree-1.0.0.AppImage
```

**All Platforms:**
```bash
npm run build
# Builds for current OS
```

### After Building

Installers are created in `dist/` folder:
- **Windows:** `.exe` files (installer + portable)
- **Mac:** `.dmg` and `.zip` files
- **Linux:** `.AppImage` and `.deb` files

Ready to share or distribute!

### Add Sample Data (Before Building)

```bash
npm run sample
```

This loads 15 sample cattle into the database, so the app starts with data.

---

## First Run

1. Launch the app
2. You'll see an empty cattle list
3. Click **"Add New Cattle"** 
4. Fill in the form:
   - **ID:** Auto-generated
   - **Ear Tag:** Unique identifier (required)
   - **Name:** Cattle's name
   - **Date of Birth:** When born
   - **Skin Color:** Pick a color
   - **Gender:** Female or Male
   - **Mother/Father:** Select if parents exist
5. Click **Submit**
6. New cattle appears in list
7. Click on cattle to see family tree
8. Build your family tree!

---

## Data Storage

Data stored locally on your computer:
- **Windows:** `C:\Users\<YourName>\AppData\Roaming\Cattle Family Tree\`
- **Mac:** `~/Library/Application Support/Cattle Family Tree/`
- **Linux:** `~/.config/Cattle Family Tree/`

Backups are automatically created - data persists even if app crashes.

---

## Troubleshooting

**App won't start:**
- Make sure Node.js is installed
- Run `npm install` again
- Try `npm run electron`

**Linux: "Missing X server or $DISPLAY" error:**
- You're running in a headless environment (no display)
- Install xvfb: `sudo apt-get install xvfb`
- Start virtual display: `export DISPLAY=:99 && Xvfb :99 -screen 0 1024x768x24 &`
- Then run the app: `npm run electron`
- Or use: `./start-electron.sh`

**Linux: "cannot open shared object file" errors:**
- Missing system libraries
- Run the prerequisite installation command above
- Then rebuild: `npx electron-rebuild`

**Data missing:**
- Check the data folder (paths above)
- Database should be `cattle.db`

**Can't build:**
- Update Node.js to latest version
- Delete `node_modules/` folder
- Run `npm install` again
- Rebuild native modules: `npx electron-rebuild`

**Windows: "Windows Defender SmartScreen" warning:**
- This is normal for unsigned apps
- Click "More info" → "Run anyway"
- Or purchase a code-signing certificate to avoid

---

## Questions?

See: 
- **DESKTOP_APP.md** - Detailed development guide
- **GETTING_STARTED.md** - Feature walkthrough
- **FEATURES.md** - All features explained

Happy cattle tracking! 🐄🌳
