# Samacheer Maths — Architecture, Signing & Android-Only Owner Action Guide (V1.2)

**Organization:** VER labs · **Product:** Samacheer Maths · **Package ID:** `in.samacheermaths.app` · **Release Candidate:** `1.0.2` (versionCode `3`)

---

## 1. Architecture: One Source of Truth, Two Platforms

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
│  → /site/sync/manifest.json  │                    │  + verify_android_package.cjs│
│  (G12 auth: Website ONLY)    │                    │  → Test APK & Release AAB    │
└──────────────┬───────────────┘                    └──────────────┬───────────────┘
               │  HTTPS-Only + SHA-256 Declarative JSON Sync       │
               │  (Zero executable JS/code downloaded!)            │
               └──────────────────────►────────────────────────────┘
                                        │
                    ┌───────────────────▼───────────────────┐
                    │   Installed Android App (Offline-1st) │
                    │   • Bundled 1,641 G9 & G10 Questions  │
                    │   • KaTeX + Tamil Fonts + SVG Diagrams│
                    │   • IndexedDB Staging → Atomic Swap   │
                    │   • Corrupt Update Reject + Rollback  │
                    └───────────────────────────────────────┘
```

### Artifact Classification (Never Confuse These Three)
1. **Signed Test APK (`*-test-signed.apk`):** Signed with Android debug key. Install directly on your Android phone for physical testing. **Cannot be uploaded to Google Play Console.**
2. **Unsigned Release AAB (`*-release-unsigned.aab`):** Built when GitHub signing secrets are not yet configured. **NOT Google Play submission-ready.**
3. **Production Upload-Key-Signed AAB (`*-release-signed.aab`):** Built automatically by GitHub Actions once your 4 private signing secrets are configured. **Google Play Console submission-ready** (enroll in Google Play App Signing on first upload).

---

## 2. 14-Step Android-Only Owner Action Guide (No PC Required)

You can complete every owner-controlled step directly from your Android phone (using Chrome in **Desktop site** mode where noted, plus **Termux** for one-time keystore creation).

### Step 1 — Download & Install the Latest V1.0.2 Signed Test APK
1. Open Chrome on your Android phone and go to:
   `https://github.com/vigneswaranmba20-afk/Triggle/actions/workflows/android-build.yml`
2. Tap the latest green **Samacheer Maths Android Build (APK & AAB)** run for `v1.0.2 (c3)`.
3. Scroll to **Artifacts** → tap **samacheer-maths-android-apk** to download the `.zip`.
4. Open Android **Files** app → **Downloads** → extract the `.zip` → tap `samacheer-maths-v1.0.2-c3-test-signed.apk`.
5. If prompted, tap **Settings → Allow from this source**, then tap **Install**.

### Step 2 — Complete Physical-Device Verification
Open **Samacheer Maths** on your phone and verify (also see `docs/LAUNCHPAD_V1_1_PHYSICAL_ANDROID_CHECKLIST.md`):
- Turn on **Airplane Mode**, force-close the app, reopen it, and confirm Class 9 & Class 10 lessons, KaTeX equations, Tamil font, and SVG diagrams work offline.
- Tap **Class 12** → confirm the bilingual **"Development in progress."** dialog opens (no login/password field, no error page).
- Tap **About Samacheer Maths** → confirm version `1.0.2`, VER labs, Privacy Policy link, official website link, and disclaimer.
- Verify status bar (top) and navigation bar (bottom) never overlap buttons in portrait or landscape.
- Test Android Back button / gesture navigation from Question → Chapter → Home → Exit.

### Step 3 — Confirm Google Developer Identity Verification
1. Open [Google Play Console](https://play.google.com/console) in Chrome (**Desktop site**).
2. Go to **Manage account → Account details**.
3. Verify your legal name, legal address, developer email (6-digit OTP), and phone number (6-digit OTP).
   - Official guide: [Verify your developer identity information](https://support.google.com/googleplay/android-developer/answer/10841920)

### Step 4 — Complete Developer Device Verification (Personal Accounts)
1. Install the official **Google Play Console** app from Google Play on your Android phone.
2. Sign in with your developer account and follow the **Verify your device** prompt so Google confirms you have access to a real Android phone for testing.
   - Official guide: [Verifying your Play Console developer account](https://support.google.com/googleplay/android-developer/answer/14177239)

### Step 5 — Generate & Securely Back Up Your Upload Keystore (Android Termux)
> **Security Rule:** Never share, email unencrypted, or commit your keystore or passwords to GitHub. Keep an encrypted offline backup!

1. Install **Termux** from F-Droid (or GitHub Releases) on your Android phone.
2. Run these exact commands in Termux:
   ```bash
   pkg update -y && pkg install -y openjdk-21 openssl-tool
   mkdir -p ~/samacheer-keys && cd ~/samacheer-keys

   keytool -genkeypair -v -storetype PKCS12 \
     -keystore samacheer-upload.keystore \
     -alias samacheer-upload \
     -keyalg RSA -keysize 2048 -validity 10000
   ```
   *(Enter a strong password you save in your password manager, and enter `VER labs` for Organization / `IN` for Country.)*
3. **Create an encrypted offline backup immediately:**
   ```bash
   openssl enc -aes-256-cbc -pbkdf2 -salt \
     -in samacheer-upload.keystore \
     -out samacheer-upload.keystore.enc
   ```
   Copy `samacheer-upload.keystore.enc` to an offline USB drive / encrypted cloud vault, and save the keystore password, key alias (`samacheer-upload`), key password, and backup passphrase in a password manager (e.g., Bitwarden / KeePassDX).
4. Print the Base64 string to copy into GitHub Secrets:
   ```bash
   base64 -w 0 samacheer-upload.keystore > keystore.b64
   cat keystore.b64
   ```
   *(After adding to GitHub Secrets in Step 6, delete `keystore.b64` with `rm -f ~/samacheer-keys/keystore.b64`.)*

### Step 6 — Configure GitHub Repository Signing Secrets
1. Open Chrome → `https://github.com/vigneswaranmba20-afk/Triggle/settings/secrets/actions`
2. Tap **New repository secret** and add these exact 4 secrets:
   - `ANDROID_KEYSTORE_BASE64` → paste the single-line Base64 output from Step 5
   - `ANDROID_KEYSTORE_PASSWORD` → your keystore password
   - `ANDROID_KEY_ALIAS` → `samacheer-upload`
   - `ANDROID_KEY_PASSWORD` → your key password

### Step 7 — Generate the Production Upload-Key-Signed AAB
1. Open `https://github.com/vigneswaranmba20-afk/Triggle/actions/workflows/android-build.yml`
2. Tap **Run workflow** → keep `version_name: 1.0.2` and `version_code: 3` → tap **Run workflow**.
3. Wait ~3–4 minutes for green completion.
4. Confirm the build summary says **`AAB Signing Status: SIGNED (upload key — Play Console ready)`**.
5. Download the **samacheer-maths-android-aab** artifact and extract `samacheer-maths-v1.0.2-c3-release-signed.aab`.

### Step 8 — Create the Application in Google Play Console
1. Open [Google Play Console](https://play.google.com/console) (**Desktop site**).
2. Tap **Create app**:
   - App name: `Samacheer Maths`
   - Default language: `English (India)` (also add `Tamil – ta-IN` translation)
   - App or game: `App` · Free or paid: `Free`
   - Confirm Developer Program Policies & US export laws → **Create app**.

### Step 9 — Complete Store Listing & Policy Declarations
Use the copy, assets, and verified answers in `docs/google-play/GOOGLE_PLAY_READINESS_PACK.md`:
- **Grow users → Store presence → Main store listing:** Upload `play-store-icon-512x512.png`, `play-store-feature-graphic-1024x500.png`, all 8 screenshots from `docs/google-play/screenshots/`, and English + Tamil descriptions.
- **Monitor and improve → Policy and programs → App content:**
  - Privacy Policy URL: `https://samacheermaths.in/site/privacy.html`
  - App Access: All functionality available without special access
  - Ads: **No**, my app does not contain ads
  - Content Rating (IARC): Complete questionnaire (Pure Education → Everyone / PEGI 3)
  - Target Audience: Ages 13–15, 16–17 (verify Families compliance if <13 selected)
  - Data Safety: **No** user data collected or shared
  - Government Apps: **No** (independent educational app)

### Step 10 — Upload Signed AAB to Internal Testing
1. Go to **Test and release → Testing → Internal testing → Create new release**.
2. Keep **Google Play App Signing** enabled (default).
3. Upload `samacheer-maths-v1.0.2-c3-release-signed.aab`, paste the release notes, tap **Next → Save → Start rollout to Internal testing**.
4. Add your own Gmail to the testers list, install via the Internal Testing Play Store link, and confirm Play Store delivery works cleanly.

### Step 11 — Create the Closed Testing Track
1. Go to **Test and release → Testing → Closed testing → Manage track (Alpha / Closed testing)**.
2. Select target countries (**India** or all countries).
3. Under **Testers**, create an email list (e.g., `samacheer-founding-testers`) and add the Gmail addresses of your **20 genuine testers**.
4. Promote your Internal Testing release (or upload the signed AAB) to Closed testing and submit for Google review.

### Step 12 — Invite Genuine Testers
1. Once Google approves the Closed Testing track, copy the **Join on the web** opt-in link from Play Console.
2. Send the English or Tamil WhatsApp invitation from `docs/google-play/CLOSED_TESTING_PROGRAMME_PACK.md` along with the opt-in link.

### Step 13 — Complete the 14-Day Continuous Testing Period
1. Track participation in `docs/google-play/CLOSED_TESTING_PROGRAMME_PACK.md` so at least **12+ testers remain continuously opted in for 14 full days**.
2. Collect genuine feedback, fix any S1/S2 bugs by bumping `versionCode` and pushing an updated signed AAB to Closed Testing.

### Step 14 — Apply for Production Access
1. After 14 continuous days with 12+ opted-in testers, open Play Console **Dashboard → Apply for production**.
2. Complete the production-access questionnaire using the prepared worksheet in `docs/google-play/CLOSED_TESTING_PROGRAMME_PACK.md`.
3. Wait for Google Play review approval, then roll out **Samacheer Maths** to Production!
