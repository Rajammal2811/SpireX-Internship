# GitHub Upload Plan — `Rajammal2811/SpireX-Internship`

> **Safety Status:** No files have been initialized as a Git repository, committed, pushed, or published. Run the commands below **only after reviewing everything** (and optionally adding Tasks 1–9 and Tasks 10–14).

## 1. Pre-Upload Verification Checklist
- [x] Each task lives in its own independent folder with zero mixed CSS/JS/assets.
- [x] No passwords, API keys, secrets, or tokens exist in any file (Task 17 uses keyless Open-Meteo).
- [x] `.gitignore` is included at the repository root.
- [x] Individual `README.md` files exist for Tasks 15–19.
- [x] Main `README.md` and `TASK-MAPPING-REPORT.md` are prepared.
- [ ] **Optional before first push:** Copy your previously completed Tasks 1–9 folders into `c:\Users\USER\task\SpireX-Internship\` if you want all tasks in one repository.
- [ ] **Pending:** Confirm project names/requirements for Tasks 10–14 and resolve Task 16 conflict (Restaurant Management System).

## 2. Create the GitHub Repository (On github.com)
1. Sign in to GitHub as **Rajammal2811**.
2. Click **New repository**.
3. Repository name: **`SpireX-Internship`**
4. Visibility: Public (recommended for internship evaluation) or Private.
5. **Do NOT** initialize with a README, `.gitignore`, or license (this folder already contains them).
6. Click **Create repository**.

## 3. Exact Git Commands (PowerShell on Windows)

Open PowerShell and run:

```powershell
# 1. Navigate into the prepared repository folder
cd "c:\Users\USER\task\SpireX-Internship"

# 2. Initialize a new Git repository on the main branch
git init -b main

# 3. Review files to be staged
git status

# 4. Stage all project files
git add .

# 5. Create the initial commit
git commit -m "Add SpireX internship Tasks 15-19 with docs and audit report"

# 6. Link your GitHub remote repository
git remote add origin https://github.com/Rajammal2811/SpireX-Internship.git

# 7. Push to GitHub (will prompt for authentication if not already signed in)
git push -u origin main
```

## 4. Optional: Enable GitHub Pages
After pushing, you can host all 5 interactive demos live for evaluators:
1. Open `https://github.com/Rajammal2811/SpireX-Internship/settings/pages`.
2. Under **Build and deployment → Source**, choose **Deploy from a branch**.
3. Select branch **`main`** and folder **`/ (root)`**, then click **Save**.
4. Each task will be accessible at:
   - `https://rajammal2811.github.io/SpireX-Internship/Task-15-Employee-Management-System/`
   - `https://rajammal2811.github.io/SpireX-Internship/Task-16-Travel-Booking-Website/`
   - `https://rajammal2811.github.io/SpireX-Internship/Task-17-Weather-Dashboard/`
   - `https://rajammal2811.github.io/SpireX-Internship/Task-18-Virtual-Keyboard/`
   - `https://rajammal2811.github.io/SpireX-Internship/Task-19-Colour-Palette-Generator/`
