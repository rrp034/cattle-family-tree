# How to Whitelist Cattle Family Tree on Windows

## Step-by-Step: Add File to Windows Defender Exclusions

### Method 1: Quick Way (Recommended)

**Step 1: Open Windows Security**
- Click the **Start button** (Windows logo)
- Type: `windows security`
- Click on **Windows Security** when it appears
- Wait for it to open

**Step 2: Go to Virus Protection Settings**
- Click **"Virus & threat protection"** (left side menu)
- Under "Virus & threat protection settings" click **"Manage settings"**

**Step 3: Add Exclusion**
- Scroll down to **"Exclusions"** section
- Click **"Add or remove exclusions"**

**Step 4: Add the .exe File**
- Click **"Add an exclusion"** button
- Select **"File"** (or **"Folder"** if you want to exclude entire Downloads folder)
- Navigate to where you downloaded the .exe file
  - Usually: `C:\Users\YourUsername\Downloads\`
- Find the file: `Cattle Family Tree Setup 1.0.0.exe`
- Click it → Click **"Open"**
- Windows Defender will add it to exclusions (takes a few seconds)

**Step 5: Try Running the File Again**
- Go to **Downloads** folder
- Double-click `Cattle Family Tree Setup 1.0.0.exe`
- It should now run without being blocked!

---

### Method 2: Exclude Entire Downloads Folder (Easier)

If you have many files being blocked:

**Step 1: Open Windows Security**
- Click **Start**
- Type: `windows security`
- Press Enter

**Step 2: Virus & Threat Protection**
- Click **"Virus & threat protection"**
- Click **"Manage settings"** under settings section

**Step 3: Add Folder Exclusion**
- Scroll to **"Exclusions"**
- Click **"Add or remove exclusions"**
- Click **"Add an exclusion"** → **"Folder"**
- Navigate to: `C:\Users\YourUsername\Downloads\`
- Click **"Select Folder"**
- Click **"Yes"** when it asks for permission
- Done! All files in Downloads are now trusted

**Step 4: Run the .exe**
- Go to Downloads
- Double-click the installer
- It will run without issues

---

### Method 3: Quarantine History (If File Was Already Blocked)

If the .crdownload file was already quarantined:

**Step 1: Open Windows Security**
- Click **Start** → Type `windows security` → Press Enter

**Step 2: Check Quarantine**
- Click **"Virus & threat protection"**
- Click **"Quarantine history"** (or "Scan history")
- Look for any files related to "Cattle" or the installer

**Step 3: Restore If Needed**
- Right-click the file
- Click **"Restore"**
- Click **"Yes"** to confirm

**Step 4: Then Whitelist It**
- Follow **Method 1 or 2** above to add to exclusions
- Try running the .exe again

---

## Troubleshooting

### "I don't see 'Manage settings' option"

Try this instead:
1. Click **Start** → Type `Defender`
2. Click **Windows Defender Security Center**
3. Click the **Shield icon** on the left
4. Click **"Virus & threat protection"** at the bottom
5. Click **"Manage settings"** under settings section

### "Exclusions button is grayed out"

This means you need admin rights:
1. Right-click **Windows Security** → **Run as administrator**
2. Try adding exclusion again

### File still blocked after whitelisting?

Try **Method 2** (exclude entire Downloads folder instead)

---

## After Whitelisting

Once the .exe is whitelisted:

1. **Double-click the .exe file**
2. You may see **SmartScreen popup** - click **"More info"** → **"Run anyway"**
3. Installer window opens
4. Click **"Next"** through the setup
5. Click **"Install"**
6. When done, click **"Finish"**
7. Desktop shortcut created
8. App launches!

---

## Still Not Working?

If you've whitelisted and it still doesn't work:

**Option A: Build from Source** (Recommended)
- Avoids antivirus issues entirely
- Get latest code with improvements
- Takes 5-10 minutes

```cmd
git clone https://github.com/rrp034/cattle-family-tree.git
cd cattle-family-tree
npm install
npx electron-rebuild
npm run build-win
```

Then install from `dist/` folder - no antivirus warnings!

**Option B: Check Antivirus Logs**
- If you have third-party antivirus (not Windows Defender), check its logs
- Usually found in System Tray or Settings
- Whitelist/restore quarantined files there

---

## Prevention for Future

After installing successfully:

1. **Pin the app to Start Menu**
   - Find the app in Start Menu
   - Right-click → **Pin to Start**
   - Launch from Start instead of Downloads

2. **Move installer out of Downloads**
   - Create a folder: `C:\Program Files\Installers\`
   - Move the .exe there
   - Or keep it on a USB drive

This prevents antivirus from constantly monitoring it.

---

Need more help? Let me know what step you're stuck on!
