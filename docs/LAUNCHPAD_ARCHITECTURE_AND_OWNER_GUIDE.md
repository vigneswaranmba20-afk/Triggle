# Samacheer Maths — Architecture, Signing & Android-Only Owner Guide

**Organization:** VER labs · **Product:** Samacheer Maths · **Package ID:** `in.samacheermaths.app`

---

## 1. Architecture: One Project, Two Platforms, One Source of Truth

```
                   ┌──────────────────────────────────────────┐
                   │   GitHub Repository (site/ — Single      │
                   │   Source of Truth: G9 & G10 Curriculum)  │
                   └────────────────────┬─────────────────────┘
                                        │
              ┌─────────────────────────┴─────────────────────────┐
              ▼                                                   ▼
┌──────────────────────────────┐                    ┌──────────────────────────────┐
│  Web Production Pipeline     │                    │  Android Capacitor Pipeline  │
│  build_student_release.cjs   │                    │  tools/build_android_web.cjs │
│  + build_curriculum_sync.cjs │                    │  + npx cap sync android      │
│  → samacheermaths.in/site/   │                    │  + Gradle (API 36, 16KB)     │
│  → /site/sync/manifest.json  │                    │  → Test APK & Release AAB    │
└──────────────┬───────────────┘                    └──────────────┬───────────────┘
               │  HTTPS + SHA-256 Declarative JSON Sync            │
               │  (Zero executable JS downloaded!)                 │
               └──────────────────────►────────────────────────────┘
                                        │
                    ┌───────────────────▼───────────────────┐
                    │   Installed Android App (Offline-1st) │
                    │   • Bundled G9 & G10 + KaTeX + Fonts  │
                    │   • IndexedDB Staging → Atomic Swap   │
                    │   • Corrupt Update Reject + Rollback  │
                    └───────────────────────────────────────┘
```

### Automatic Curriculum Updates vs. Google Play App Updates (Section 10)
- **Automatic Sync (`site/sync/*.json`, NO Play Store update needed):** new exercises, mathematical corrections, Tamil/English translation fixes, concepts, SVG diagram references, video references, withdrawn question filtering, and future syllabus updates within `schemaVersion: 1`.
- **Google Play Update (`.aab` release required):** native Android plugins/permissions, Capacitor/Android SDK upgrades, executable JS/UI changes, launcher icon changes, or breaking schema changes (`schemaVersion >= 2`).

---

## 2. Android-Only Owner Workflow (No Desktop or Android Studio Required)

You can test the app and manage releases **entirely from your Android phone**:

### A. Installing the Signed Test APK on Your Android Phone
1. Open the GitHub Release link (or the **GitHub Actions → Samacheer Maths Android Build** run link) in Chrome on your Android phone.
   - *Note:* GitHub Actions artifact links require signing in to GitHub and download a `.zip` file (extract it using Android **Files** app to get the `.apk`). GitHub **Release** links let you download the `.apk` directly without unzipping!
2. Tap `samacheer-maths-v1.0.0-c1-test-signed.apk` to download.
3. Tap the downloaded APK in your **Files** app or Downloads notification.
4. If Android prompts *"For your security, your phone currently isn't allowed to install unknown apps from this source"*, tap **Settings → Allow from this source**, then tap **Install**.
5. Launch **Samacheer Maths** from your app drawer — it runs as a standalone native Android app independent of Chrome!
6. **Quick verification checklist on your phone:**
   - Open Class 9 and Class 10 lessons in English and Tamil.
   - Turn on **Airplane Mode**, close the app completely, reopen it, and confirm lessons, KaTeX math, and diagrams open offline.
   - Press the Android system **Back** button from a question → returns to chapter → home → exits cleanly.

### B. Triggering a New Android Build from Your Phone
1. Open `https://github.com/vigneswaranmba20-afk/Triggle/actions/workflows/android-build.yml` in Chrome on your phone.
2. Tap **Run workflow**, optionally enter the new `version_name` (e.g. `1.0.1`) and incremented `version_code` (e.g. `2`), and tap **Run workflow**.
3. Wait ~4–6 minutes for the green checkmark, then download the APK and AAB artifacts directly from the run summary.

---

## 3. Release Signing & Upload Key Security (Section 17)

**Never commit any `.keystore`, `.jks`, or passwords to GitHub.**

To produce a **signed, Play-Console-ready `.aab`** via GitHub Actions:
1. Generate a private upload keystore once (using any secure environment with `keytool`, or Android Termux `openjdk-21`):
   ```bash
   keytool -genkeypair -v -storetype PKCS12 \
     -keystore samacheer-upload.keystore \
     -alias samacheer-upload \
     -keyalg RSA -keysize 2048 -validity 10000
   ```
2. **Immediately make an encrypted offline backup** of `samacheer-upload.keystore` and its passwords (e.g., encrypted USB drive / password manager). Losing this key prevents signing future Play Store updates unless you go through Google Play App Signing key reset.
3. Encode the keystore as Base64 (`base64 -w 0 samacheer-upload.keystore`) and add these 4 **GitHub Repository Secrets** (GitHub → Settings → Secrets and variables → Actions):
   - `ANDROID_KEYSTORE_BASE64`
   - `ANDROID_KEYSTORE_PASSWORD`
   - `ANDROID_KEY_ALIAS` (e.g. `samacheer-upload`)
   - `ANDROID_KEY_PASSWORD`
4. Run **Actions → Samacheer Maths Android Build**. The workflow automatically decodes the keystore in ephemeral runner memory, signs `samacheer-maths-v1.0.0-c1-release-signed.aab`, deletes the temporary keystore file immediately, and attaches the Play-upload-ready `.aab` + `SHA256SUMS.txt`.
5. Upload the signed `.aab` in **Google Play Console** (mobile Chrome in "Desktop site" mode works well!) under **Testing → Internal testing** first, with **Google Play App Signing** enabled.
