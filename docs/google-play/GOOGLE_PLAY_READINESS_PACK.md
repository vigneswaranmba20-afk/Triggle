# Samacheer Maths — Google Play Readiness Pack (PROJECT LAUNCHPAD V1.0)

> **Release Gate Notice:** Do **NOT** prematurely publish to Google Play until owner account verification is complete, the owner configures their upload signing keystore in GitHub Secrets, physical-device verification is confirmed, and Closed Testing requirements (12 testers for 14 continuous days) are satisfied.

---

## 1. Core Listing Identity

| Field | Value |
|---|---|
| **Application Title** | `Samacheer Maths` |
| **Developer / Brand** | `VER labs` |
| **Permanent Package ID** | `in.samacheermaths.app` *(locked before first Play Console upload)* |
| **Version Name / Code** | `1.0.0` / `1` |
| **Category** | `Education` |
| **Pricing & Monetization** | **Free**, No Ads, No In-App Purchases, No Subscriptions |
| **Primary Market** | India (Tamil Nadu) |
| **Languages** | English (`en-IN`), Tamil (`ta-IN`) |
| **Privacy Policy URL** | `https://samacheermaths.in/site/privacy.html` |
| **Website** | `https://samacheermaths.in` |

---

## 2. Store Descriptions (English & Tamil)

### English — Short Description (78 / 80 chars)
`Free Samacheer Kalvi Class 9 & 10 Maths in English & Tamil — works offline.`

### English — Full Description
Samacheer Maths by VER labs is a free, clean, offline-ready mathematics learning application for Tamil Nadu Samacheer Kalvi Class 9 and Class 10 students, available in both English and Tamil.

**What you get:**
- **Classes 9 & 10 Complete Exercises:** 1,641 structured textbook-aligned questions with clear, step-by-step solutions and properly typeset mathematical equations (fractions, roots, powers, trigonometry, matrices, statistics, and probability).
- **Bilingual English & Tamil Support:** Switch seamlessly between English and Tamil (தமிழ்) at any time.
- **Offline-First Study:** Core questions, step-by-step solutions, concepts, mathematical fonts, and SVG diagrams are bundled inside the app so you can study without internet access.
- **Automatic Curriculum Updates:** When VER labs verifies new exercises or mathematical corrections on samacheermaths.in, compatible updates sync automatically in the background without reinstalling the app.
- **Student-Safe Design:** 100% free at launch, no login or account required, no ads, no tracking SDKs, and no unnecessary permissions.

*Note: Class 12 is currently marked "Development in progress" and is not yet included in this release.*

**Independent Educational Application Disclaimer:**
Samacheer Maths is an independent educational application developed by VER labs. It is not affiliated with, endorsed by, or an official application of the Government of Tamil Nadu, the Tamil Nadu State Board, or SCERT Tamil Nadu.

---

### Tamil — Short Description (74 / 80 chars)
`9 & 10 ஆம் வகுப்பு சமச்சீர் கணிதம் — தமிழ் & ஆங்கிலம், இணையமின்றி படிக்க.`

### Tamil — Full Description
VER labs வழங்கும் **சமச்சீர் கணிதம் (Samacheer Maths)** தமிழ்நாடு சமச்சீர் கல்வி 9 மற்றும் 10 ஆம் வகுப்பு மாணவர்களுக்கான இலவச, இணையமின்றிப் பயன்படுத்தக்கூடிய கணிதக் கற்றல் செயலியாகும்.

**சிறப்பம்சங்கள்:**
- **9 & 10 ஆம் வகுப்பு பயிற்சிகள்:** 1,641 கணித வினாக்களுக்கான தெளிவான படிப்படியான தீர்வுகள், கருத்து விளக்கங்கள் மற்றும் கணிதப் படங்கள்.
- **தமிழ் மற்றும் ஆங்கிலம்:** ஒரே தட்டலில் தமிழ் மற்றும் ஆங்கில மொழிகளுக்கு இடையே மாறலாம்.
- **இணையமின்றிப் படிக்கலாம் (Offline):** நிறுவிய உடனேயே முக்கிய பாடங்கள், தீர்வுகள் மற்றும் படங்கள் இணைய இணைப்பின்றி இயங்கும்.
- **தானியங்கி பாடத்திட்டப் புதுப்பிப்புகள்:** செயலியை மீண்டும் நிறுவாமலேயே சரிபார்க்கப்பட்ட பாடத்திட்டத் திருத்தங்கள் தானாகப் புதுப்பிக்கப்படும்.
- **மாணவர் பாதுகாப்பு:** உள்நுழைவு (Login) இல்லை, விளம்பரங்கள் இல்லை, தேவையற்ற அனுமதிகள் இல்லை.

*குறிப்பு: 12 ஆம் வகுப்பு தற்போது "Development in progress" நிலையில் உள்ளது.*

**சுயாதீனக் கல்விச் செயலி அறிவிப்பு:**
சமச்சீர் கணிதம் என்பது VER labs உருவாக்கிய சுயாதீனக் கல்விச் செயலியாகும். இது தமிழ்நாடு அரசு, தமிழ்நாடு மாநிலப் பாடத்திட்ட வாரியம் அல்லது SCERT தமிழ்நாடு ஆகியவற்றின் அதிகாரப்பூர்வ செயலி அல்ல.

---

## 3. Store Graphics & Screenshots

| Asset | Path in Repository | Specification |
|---|---|---|
| **512 × 512 App Icon** | `docs/google-play/assets/play-store-icon-512x512.png` | 512×512 PNG |
| **1024 × 500 Feature Graphic** | `docs/google-play/assets/play-store-feature-graphic-1024x500.png` | 1024×500 PNG |
| **App Screenshots** | `docs/google-play/screenshots/01-home-en.png` .. `07-offline-airplane-mode.png` | 390×844 @2x (780×1688 PNG) |

---

## 4. Data Safety Declaration Worksheet (Audited Behavior)

Based on direct code and manifest audit (`android/app/src/main/AndroidManifest.xml`, `capacitor.config.json`, `site/assets/curriculum-sync.js`):

| Question | Answer | Evidence / Notes |
|---|---|---|
| Does your app collect or share any of the required user data types? | **No** | Zero analytics SDKs, zero Firebase/Supabase, zero ads, zero login/accounts. Local study progress stays on-device (`localStorage` / `IndexedDB`). |
| Outbound HTTPS traffic | Read-only to `https://samacheermaths.in` | Solely for declarative curriculum JSON sync (`sync/manifest.json`) and optional student-initiated video streaming. Standard web CDN infrastructure (Cloudflare Pages / GitHub Pages) processes transient IP/HTTP headers for delivery security only — disclosed transparently in `privacy.html`. |
| Advertising ID (`AD_ID`) | **Not used & explicitly removed** | `<uses-permission android:name="com.google.android.gms.permission.AD_ID" tools:node="remove" />` |
| Dangerous permissions | **None** | Manifest declares ONLY `INTERNET` and `ACCESS_NETWORK_STATE`. |

---

## 5. Content Rating, Target Audience & Families Policy Checklist

- **Content Rating (IARC):** Educational reference / mathematics only -> **Everyone / PEGI 3 / USK 0**. No violence, UGC, social chat, gambling, or purchases.
- **Target Audience:** Ages **13–15** and **16–17** (Classes 9 & 10 in Tamil Nadu typically serve ages 13–16).
  - *Families Policy Check:* If selecting any age group under 13, ensure Google Play Families Self-Certified Ads SDK compliance is N/A (zero ads!), privacy policy clearly discloses children's privacy (done in `site/privacy.html`), and external links (e.g., GitHub issues / textbook references) remain minimal and non-commercial.
- **Independent Government Disclaimer:** Displayed prominently in store description and `site/privacy.html` (required by Google Play Misleading Claims / Government Apps policy so the app is never mistaken for an official TN government app).
- **Rights & Textbook Reproduction Audit (Section 14):**
  - All step-by-step solutions, explanations, concept modules, and SVG diagrams are independently authored by VER labs.
  - Textbook exercise references cite the prescribed 2025 Tamil Nadu State Board syllabus for educational alignment; before wide public commercial launch, the owner should retain final legal sign-off on verbatim textbook question wording vs. fair-dealing educational commentary under Indian copyright law.

---

## 6. Release Notes (v1.0.0)

- **English:** Initial Android release of Samacheer Maths for Classes 9 & 10 (English & Tamil). Includes offline-first study for 1,641 questions, KaTeX mathematical typesetting, SVG diagrams, and automatic verified curriculum synchronization.
- **Tamil:** 9 மற்றும் 10 ஆம் வகுப்புகளுக்கான சமச்சீர் கணிதம் Android முதல் பதிப்பு (v1.0.0). 1,641 வினாக்கள், இணையமில்லா கற்றல், தமிழ் & ஆங்கில ஆதரவு மற்றும் தானியங்கி பாடத்திட்டப் புதுப்பிப்புகள்.

---

## 7. Testing Tracks & Production Access Checklist (Personal Developer Account)

1. **Internal Testing (Immediate — after upload keystore is configured):**
   - Upload the **signed** `.aab` (`samacheer-maths-v1.0.0-c1-release-signed.aab`) to **Testing → Internal testing** in Play Console.
   - Enroll Google Play App Signing (recommended default).
   - Install via the Internal Testing opt-in link on your personal Android device and confirm cold startup, airplane-mode offline study, Tamil/English switching, and back navigation.
2. **Closed Testing (Mandatory for Personal Accounts created after Nov 2023):**
   - Create a Closed Testing track, add **at least 12 real testers** (friends, students, teachers — never fake testers).
   - Ensure **at least 12 testers remain continuously opted in for at least 14 consecutive days**.
   - Collect genuine feedback and fix any reported device-specific issues.
3. **Production Access Application Checklist:**
   - [ ] Google Play developer identity & account verification completed.
   - [ ] Owner upload keystore configured in GitHub Secrets & backed up offline.
   - [ ] Signed release AAB generated by `android-build.yml` and uploaded to Play Console.
   - [ ] Physical Android device testing completed by owner (startup, offline, Tamil/English, sync).
   - [ ] 12+ testers opted in to Closed Testing for 14+ continuous days.
   - [ ] Privacy Policy live at `https://samacheermaths.in/site/privacy.html`.
   - [ ] Store listing, Data Safety, Content Rating, and Target Audience declarations submitted.
   - [ ] Owner explicitly approves Production release.
