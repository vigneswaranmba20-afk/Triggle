# PROJECT LAUNCHPAD V1.1 — Physical Android Testing Checklist

**App:** Samacheer Maths (`in.samacheermaths.app`)  
**Version:** `1.0.1` (`versionCode 2`)  
**Publisher:** VER labs  

---

## 0. Clean Installation Notes
- If **v1.0.0 (`versionCode 1`)** was installed from a different ephemeral test/debug signing certificate, uninstall v1.0.0 first before installing `samacheer-maths-v1.0.1-c2-test-signed.apk` so Android Package Installer does not reject a signature mismatch.
- Download `samacheer-maths-v1.0.1-c2-test-signed.apk` directly on your Android phone, open it from Downloads / Files, and tap **Install**.

---

## 1. Fresh Install & Offline Cold Launch
- [ ] Enable **Airplane Mode** (Wi-Fi and mobile data OFF) *before* first launch.
- [ ] Launch **Samacheer Maths** from the app drawer.
- [ ] Confirm splash screen transitions cleanly to the Samacheer Maths homepage with **zero unstyled Android WebView error screens** and **zero horizontal overflow**.
- [ ] Confirm **Class 9** (9 chapters) and **Class 10** (8 chapters) cards appear cleanly.
- [ ] Force-close (swipe away from Recents) and reopen the app while still in Airplane Mode; confirm instant offline cold launch.

---

## 2. Fix 1 — Class 12 Coming-Soon Dialog (Offline, Bilingual)
- [ ] While still in **Airplane Mode**, tap the locked **Class 12** card on the homepage (English).
- [ ] Confirm a polished modal dialog opens (no broken `./g12-preview/` navigation, no WebView error page).
- [ ] Confirm the dialog displays **“Development in progress.”** and mentions Class 9 & Class 10 offline availability.
- [ ] Close the dialog via the **Close** button, `×` button, backdrop tap, and Android system **Back** gesture/button.
- [ ] Switch language to **தமிழ் (Tamil)**, tap the locked **12 ஆம் வகுப்பு** card, and confirm the Tamil coming-soon dialog displays **“உருவாக்கப் பணிகள் நடைபெற்று வருகின்றன.”** offline.

---

## 3. Fix 2 — About Samacheer Maths (Offline, Bilingual)
- [ ] On the homepage (English), confirm the **About Samacheer Maths** button is visible below the class cards.
- [ ] Tap **About Samacheer Maths** (while offline) and verify the dialog displays:
  - [ ] App version (`Version 1.0.1 · Published by VER labs`)
  - [ ] VER labs attribution (`© 2026 VER labs`)
  - [ ] Offline functionality description
  - [ ] **Privacy Policy** link (`./privacy.html`) — tap it offline and confirm the bilingual Privacy Policy page loads cleanly with safe-area padding, and its back link / Android Back returns to the app.
  - [ ] **Official Website** link (`samacheermaths.in`) — when online, tap it and confirm it opens outside the lesson view in the device browser.
  - [ ] Independent educational disclaimer (not affiliated with Government of Tamil Nadu, Tamil Nadu State Board, or SCERT Tamil Nadu).
  - [ ] Confirm **no browser PWA “Install app” button or Chrome menu instructions** appear inside the Android app.
- [ ] Switch language to **தமிழ் (Tamil)** and confirm **சமச்சீர் கணிதம் பற்றி** is visible and opens the complete Tamil About dialog offline.

---

## 4. Fix 3 — Android Safe-Area Compliance (Edge-to-Edge)
Test in **portrait** and **landscape**, with **gesture navigation** and/or **3-button navigation**, and with **system dark mode ON & OFF**:
- [ ] **Startup / Loading:** No status bar or camera-cutout overlap.
- [ ] **Homepage Appbar:** Brand mark and **EN / தமிழ்** toggle sit completely below the status bar / punch-hole cutout, with crisp legible status bar icons.
- [ ] **Chapter & Lesson Appbar:** **Exercises** drawer button, **Home** button, and **EN / தமிழ்** toggle sit completely below the status bar with full touch target area.
- [ ] **Bottom Controls:** Lesson bottom navigation (`Previous` / `Next`), floating class dock (when shown), and scrollable lesson bottom padding clear the Android navigation bar / gesture pill cleanly.
- [ ] **Dialogs & Sidebar:** About dialog, Grade 12 coming-soon dialog, Question Picker, Figure dialog, and Sidebar drawer clear both top status bar and bottom navigation bar.
- [ ] **Privacy Policy (`privacy.html`) & Fallback (`error.html`):** Clear top status bar and bottom navigation bar cleanly.

---

## 5. Fix 4 — Full Navigation, Back Gestures & Grade 9/10 Regression Audit
- [ ] **Every Homepage Element:** Tap Class 9, Class 10, Class 12, About Samacheer Maths, EN/தமிழ் toggle, and Home brand — confirm every single target works with zero errors.
- [ ] **Grade 9 & 10 Lessons (EN & TA):** Open at least one Grade 9 chapter (e.g. Ch 1 Set Language, Ch 2 Real Numbers) and one Grade 10 chapter (e.g. Ch 2 Numbers & Sequences, Ch 6 Trigonometry). Confirm KaTeX math formulas, fractions, roots, aligned steps, and SVG diagrams render crisply offline with zero horizontal clipping.
- [ ] **Sidebar / Menu:** Open the Exercises sidebar, search/filter, switch chapters, and press Android **Back** to verify the sidebar closes first.
- [ ] **Android Back Gesture Chain:** Question → Back returns to Chapter → Back returns to Home → Back on Home exits app cleanly.
- [ ] **Reopening & State Persistence:** Switch to Tamil, mark a question learned, close and reopen the app — confirm language and learned progress persist.
- [ ] **Website Parity (Desktop/Mobile Browser):** Confirm `https://samacheermaths.in/site/` still preserves the existing Grade 12 Cloudflare preview auth flow on `./g12-preview/` and browser PWA installability.
