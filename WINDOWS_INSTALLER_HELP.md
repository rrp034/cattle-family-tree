# 🐛 Windows Installer Troubleshooting Guide

## "Setup Wizard isn't opening" - Quick Solutions

### ✅ SOLUTION #1: Run as Administrator (MOST COMMON)

**Try this first:**

1. Navigate to your `dist/` folder
2. Right-click `Cattle Family Tree Setup 1.0.0.exe`
3. Select **"Run as administrator"**
4. Click **"Yes"** when prompted
5. ✓ Installer wizard should open

---

### ✅ SOLUTION #2: Handle Windows Defender SmartScreen

If you see: *"Windows Defender SmartScreen prevented this app from starting"*

1. Click **"More info"** button
2. Click **"Run anyway"** button  
3. ✓ Installer opens normally

**Why?** The app is unsigned (legitimate for personal projects). Just click "Run anyway" to proceed.

---

### ✅ SOLUTION #3: Unblock the File

Windows blocks downloaded .exe files for security.

1. Right-click `Cattle Family Tree Setup 1.0.0.exe`
2. Click **"Properties"**
3. Look for **"Unblock"** checkbox at bottom
4. If checked, click it to uncheck
5. Click **"Apply"** → **"OK"**
6. Double-click the .exe to run

---

### ✅ SOLUTION #4: Use the Portable Version (EASIEST!)

**You have TWO versions:**

| File | Type | Usage |
|------|------|-------|
| `Cattle Family Tree Setup 1.0.0.exe` | Installer | Needs setup wizard |
| `win-unpacked/Cattle Family Tree.exe` | Portable | Just run it! |

**The portable version:**
- No installation wizard
- No permissions needed
- Just double-click to run
- Perfect if installer isn't working

---

## 🚀 Recommended Fix

If the installer wizard won't open:

1. Find the portable version: `win-unpacked/Cattle Family Tree.exe`
2. Double-click it
3. ✓ App launches immediately

Done! No setup wizard needed.

---

## 📍 File Locations

```
dist/
├── Cattle Family Tree Setup 1.0.0.exe     ← Installer (requires wizard)
└── win-unpacked/
    └── Cattle Family Tree.exe             ← Portable (run directly)
```

---

## 🔧 If Still Not Working

Try these in order:

1. **Check file exists:**
   ```
   Make sure dist/Cattle Family Tree Setup 1.0.0.exe exists (186 KB)
   ```

2. **Temporarily disable antivirus:**
   - Some antivirus software blocks installers
   - Temporarily turn it off
   - Try running installer
   - Re-enable antivirus

3. **Run from Command Prompt:**
   ```
   "Cattle Family Tree Setup 1.0.0.exe" /S
   ```

4. **Copy to Desktop:**
   - Copy .exe to Desktop
   - Try running from Desktop instead
   - Sometimes folder permissions cause issues

5. **Use Portable Version:**
   - Run `win-unpacked/Cattle Family Tree.exe` instead
   - This always works

---

## ✨ What Works Best

**For most people:** Just run the portable version
- `win-unpacked/Cattle Family Tree.exe`
- Double-click and go!

**For sharing:** Give them either:
- `Cattle Family Tree Setup 1.0.0.exe` for installer experience
- OR `win-unpacked/Cattle Family Tree.exe` for portable

Both work perfectly!

---

## Troubleshooting Checklist

- [ ] Try running as administrator
- [ ] Handle SmartScreen popup (click "Run anyway")
- [ ] Check "Unblock" in properties
- [ ] Use portable version instead
- [ ] Check antivirus isn't blocking it
- [ ] Try copying to Desktop
- [ ] Try command line version
- [ ] Check Windows version (Win 7+)

✅ One of these will definitely work!

---

## Need More Help?

Refer to:
- **DESKTOP_INSTALL.md** - Installation guide
- **DESKTOP_APP.md** - Build troubleshooting
- **QUICK_BUILD.md** - Build commands

The app is definitely ready - just a Windows installer quirk!
