# 🚀 Quick Build Guide - Desktop Installers

## TL;DR - Build in 3 Steps

```bash
# 1. Install
npm install

# 2. Test (optional but recommended)
npm run electron

# 3. Build
npm run build-win    # Windows .exe
npm run build-mac    # Mac .dmg
npm run build-linux  # Linux .AppImage
```

**Output:** Files in `dist/` folder ready to share!

---

## Platform-Specific Commands

### Windows
```bash
npm run build-win
```
Creates:
- `dist/Cattle Family Tree Setup 1.0.0.exe` - Installer
- `dist/Cattle Family Tree 1.0.0.exe` - Portable (no install)

### macOS
```bash
npm run build-mac
```
Creates:
- `dist/Cattle Family Tree-1.0.0.dmg` - DMG installer
- `dist/Cattle Family Tree-1.0.0.zip` - Zip file

### Linux
```bash
npm run build-linux
```
Creates:
- `dist/Cattle Family Tree-1.0.0.AppImage` - Universal Linux app
- `dist/Cattle*.deb` - Debian/Ubuntu package

### Build for Current OS
```bash
npm run build
```

---

## With Sample Data

```bash
npm run sample          # Load 15 cattle
npm run build-win       # Build with data
```

App launches with cattle already in database!

---

## Share & Install

1. Build using command above
2. Share `.exe` / `.dmg` / `.AppImage` file
3. Recipients run it to install
4. Done! They can start using the app

---

## Troubleshooting Build

**Build fails?**
```bash
rm -rf node_modules package-lock.json
npm install
npm run build-win
```

**npm not found?**
- Install Node.js from nodejs.org
- Restart terminal after install

**Looks stuck?**
- Building can take 2-5 minutes
- Be patient, it's working!

---

See DESKTOP_APP.md for detailed guide.
See DESKTOP_INSTALL.md for end-user guide.
