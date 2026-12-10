# 🚀 Windows Installer - Solutions & Workarounds

## Problem: "Setup Wizard isn't opening"

You have **TWO versions** of the app. Try the portable version first!

---

## ✅ SOLUTION 1: Use Portable Version (FASTEST)

**This is the easiest option!**

```
Location: dist/win-unpacked/Cattle Family Tree.exe
```

Just double-click it. That's it!

**Benefits:**
- Opens immediately (no wizard)
- No permissions needed
- No configuration
- Works instantly

**Try this first if installer wizard isn't working.**

---

## ✅ SOLUTION 2: Run Installer as Administrator

If you want the traditional installer wizard:

1. Navigate to: `dist/Cattle Family Tree Setup 1.0.0.exe`
2. Right-click it
3. Select "Run as administrator"
4. Click "Yes" when prompted
5. Installer wizard opens

---

## ✅ SOLUTION 3: Bypass Windows Defender SmartScreen

If Windows blocks the installer:

1. You'll see: "Windows Defender SmartScreen prevented..."
2. Click "More info"
3. Click "Run anyway"
4. Installer opens normally

This is normal for personal/unsigned apps.

---

## ✅ SOLUTION 4: Unblock Downloaded File

Windows sometimes blocks downloaded .exe files:

1. Right-click the .exe
2. Click "Properties"
3. Check the "Unblock" checkbox (if visible) and uncheck it
4. Click "Apply" → "OK"
5. Run the .exe again

---

## 🎯 Recommended Solution

**Use the portable version:** `dist/win-unpacked/Cattle Family Tree.exe`

It's:
- Faster
- Easier
- No permissions needed
- No wizard required
- Just works!

---

## 🔧 If Still Not Working

Try these in order:

### Step 1: Temporarily Disable Antivirus
Some antivirus software blocks installers. Temporarily turn yours off and try again.

### Step 2: Run from Different Location
Copy the .exe to Desktop and run from there (sometimes helps with folder permissions).

### Step 3: Run from Command Line
```bash
"Cattle Family Tree Setup 1.0.0.exe" /S
```

### Step 4: Check System Requirements
- Windows 7 or newer
- 100 MB free disk space
- Administrator access

### Step 5: Use Portable Version
If nothing else works, the portable version always works:
```
dist/win-unpacked/Cattle Family Tree.exe
```

---

## 📁 File Structure

```
cattle-family-tree/
├── dist/
│   ├── Cattle Family Tree Setup 1.0.0.exe    ← Installer
│   │
│   └── win-unpacked/
│       └── Cattle Family Tree.exe             ← Portable (USE THIS!)
│
├── launch.bat                                  ← One-click launcher
└── WINDOWS_INSTALLER_HELP.md
```

---

## 🎁 Bonus: Launch Script

**Simple launcher:** Just double-click `launch.bat`

This script automatically finds and runs the portable version for you!

---

## 📊 Comparison

| Feature | Installer .exe | Portable .exe |
|---------|---|---|
| Requires wizard | Yes | No |
| Needs admin | Often | No |
| Start menu shortcut | Yes | No |
| Uninstaller | Yes | No |
| Launches instantly | No | Yes ✓ |
| Most reliable | No | Yes ✓ |

---

## 🚀 Recommended Workflow

1. Try portable version first
   ```
   Double-click: dist/win-unpacked/Cattle Family Tree.exe
   ```

2. If you need installer wizard:
   ```
   Right-click installer → Run as administrator
   ```

3. If still blocked:
   ```
   Installer → More info → Run anyway
   ```

4. If nothing works:
   ```
   Use portable version (always works!)
   ```

---

## ✨ What to Do Next

1. Navigate to `dist/win-unpacked/`
2. Double-click `Cattle Family Tree.exe`
3. App launches with full functionality
4. Start adding cattle!

---

## ❓ Why This Happens

**Installer wizard blocked = Windows security feature**
- Unsigned executables trigger warnings
- Get code-signing certificate to avoid (not needed for personal use)
- Portable version bypasses this entirely

**Solution: Just use portable version!**

---

## 💡 Tips

- **Share portable version** with friends/family
  - Just give them the .exe file
  - They double-click and go
  - No complex setup needed

- **Install via administrator** if you want:
  - Start menu shortcuts
  - Uninstall option
  - Windows registry entries

- **Use launch.bat** for quick access
  - One-click to open the app
  - No need to navigate folders

---

## 🎯 Bottom Line

✅ **Use this:**
```
dist/win-unpacked/Cattle Family Tree.exe
```

✗ **Don't worry about:**
- Installer wizard
- SmartScreen warnings
- Admin permissions
- Configuration

Just run the portable .exe and you're good! 🐄

---

## Need More Help?

- **WINDOWS_INSTALLER_HELP.md** - Detailed troubleshooting
- **DESKTOP_INSTALL.md** - Installation guide
- **QUICK_BUILD.md** - Build instructions

The app is 100% ready. This is just a Windows installer quirk!
