# Build Cattle Family Tree from Source on Windows

## Complete Step-by-Step Guide

### Step 1: Open Command Prompt

1. Press **Win + R**
2. Type: `cmd`
3. Press Enter

A black command window will open.

---

### Step 2: Download the Source Code

Copy and paste this command into Command Prompt:

```cmd
git clone https://github.com/rrp034/cattle-family-tree.git
```

Press **Enter** and wait. You'll see:
```
Cloning into 'cattle-family-tree'...
remote: Enumerating objects...
(progress will show)
```

This takes 1-2 minutes. When it's done, you'll see: `done.`

---

### Step 3: Navigate to the Project Folder

Copy and paste:

```cmd
cd cattle-family-tree
```

Press **Enter**. The prompt should now show: `C:\...\cattle-family-tree>`

---

### Step 4: Install Dependencies

This downloads all the code libraries the app needs (~500 MB).

Copy and paste:

```cmd
npm install
```

Press **Enter** and wait. You'll see lots of text scrolling. This takes **3-5 minutes**.

When done, you'll see:
```
added XXX packages in XXXs
```

---

### Step 5: Rebuild Native Modules

This prepares the database library for Windows.

Copy and paste:

```cmd
npx electron-rebuild
```

Press **Enter** and wait. You'll see:
```
- Searching dependency tree
✔ Rebuild Complete
```

This takes **2-3 minutes**.

---

### Step 6: Build the Windows Installer

This creates your .exe file!

Copy and paste:

```cmd
npm run build-win
```

Press **Enter** and wait. You'll see lots of build output. This takes **3-5 minutes**.

**When done, you'll see:**
```
Building complete at: C:\...\dist
```

---

### Step 7: Find Your Installer

Your new .exe file is ready! Navigate to it:

1. Press **Win + R**
2. Type: `explorer C:\Users\YourUsername\path\to\cattle-family-tree\dist`
   (Or just: `explorer .` from Command Prompt to open current folder)
3. Press Enter

You'll see:
- `Cattle Family Tree Setup 1.0.0.exe` ← **This is your installer!**
- `Cattle Family Tree 1.0.0.exe` (portable version - optional)

---

### Step 8: Install the App

1. **Double-click** `Cattle Family Tree Setup 1.0.0.exe`
2. Click **"Next"** through the wizard
3. Choose install location (default is fine)
4. Click **"Install"**
5. Click **"Finish"**
6. Desktop shortcut created automatically
7. **App launches!**

---

## Complete Command Reference

If you want to copy-paste all commands at once:

```cmd
git clone https://github.com/rrp034/cattle-family-tree.git
cd cattle-family-tree
npm install
npx electron-rebuild
npm run build-win
```

Then navigate to the `dist/` folder to find your installer.

---

## Troubleshooting During Build

### "git is not recognized"

Git isn't installed. Download from: https://git-scm.com/download/win

### "npm is not recognized"

Node.js isn't installed or not in PATH:
1. Download from: https://nodejs.org/
2. Run installer
3. **Restart Command Prompt**
4. Try again

### "npm ERR! code ERESOLVE"

Dependency conflict. Run:
```cmd
npm install --legacy-peer-deps
```

Then:
```cmd
npx electron-rebuild
npm run build-win
```

### Build is very slow

Normal! First build takes 5-10 minutes. Grab coffee ☕

Subsequent builds are faster.

### "Failed to build" or other build errors

Try clean rebuild:
```cmd
rmdir /s /q node_modules
rmdir /s /q dist
npm install
npx electron-rebuild
npm run build-win
```

This takes longer (10-15 minutes) but fixes most issues.

---

## After Installation

Once the app is installed:

1. **Double-click** the desktop shortcut
2. **Add New Cattle** to start building your family tree
3. Data is saved to: `C:\Users\YourUsername\AppData\Roaming\Cattle Family Tree\`

---

## Optional: Add Sample Data

If you want the app to start with demo cattle:

Before running Step 8 (install), run:

```cmd
npm run sample
```

This adds 15 sample cattle. Then build:

```cmd
npm run build-win
```

The installer will include the sample data.

---

## Run the App Without Installing (Optional)

To test the app without building an installer:

```cmd
npm run electron
```

The app launches immediately (useful during development).

---

## Next Steps

After building and installing:

1. **Open the app**
2. Click **"Add New Cattle"**
3. Fill in details:
   - **Ear Tag:** Unique ID (required)
   - **Name:** Cattle's name
   - **Date of Birth:** When born
   - **Color:** Skin color
   - **Gender:** Male/Female
   - **Parents:** Select if parents exist
4. Click **Submit**
5. See your cattle in the list
6. Click cattle to view family tree

---

## Questions During Build?

The build process shows what it's doing:
- `npm install` - Installing packages
- `npx electron-rebuild` - Building native code
- `npm run build-win` - Creating installer

If a command gets stuck for >10 minutes, press **Ctrl + C** to cancel and try again.

Good luck! 🐄
