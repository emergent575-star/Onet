# oNet

A social network app with a Twitter-style design, built from the oNet logo. One web codebase (`www/`) is packaged as native Android and iOS apps with Capacitor.

## Features
- **Guest mode**: "Continue as guest" on the sign-up and sign-in screens. Guests can read the timeline, posts, profiles, search and trends. Liking, posting, replying, following and messaging all ask them to sign up.
- Sign up (name + @username), editable profile with a photo, banner, bio, location and website
- Home timeline with **For you** (ranked) and **Following** tabs, plus a "Show N posts" pill when new posts arrive
- Posts of up to 280 characters with a character-count ring, photo attachments, emoji, #hashtags, @mentions and links
- Like, repost, reply (threads), bookmark, share, view counts, and delete for your own posts
- Explore with trends and suggested accounts, plus search for people, posts and hashtags
- Notifications for likes, reposts, replies and follows, with unread badges
- Direct messages with a typing indicator
- Light and dark themes (follows the device setting), safe areas for notches, haptics, and the Android back button

## Backend (Supabase)
- Project **oNet** (`pkrafuakiwahvrikppcs`, eu-west-1). The connection is set in `www/config.js`; the publishable key is safe to ship.
- Tables: profiles, posts, likes, reposts, bookmarks, follows, blocks, reports, notifications and messages. Every table has Row Level Security turned on.
- Database triggers keep the like, repost, reply and follower counts, and create notifications, including for @mentions.
- Realtime pushes new posts, notifications and DMs.
- Photos are stored in the public `media` bucket, with each user's files in a folder named after their user id.
- Safety: users can block and report, and can delete their own account (both App Store requirements). Read reports in the dashboard under Table Editor → `reports`.
- The full schema is in `supabase/migrations/`.

**Before launch, in the Supabase dashboard → Authentication:**
1. **Sign In / Providers → Email → "Confirm email"**: either turn it off so people can post right after signing up, or keep it on and set up custom SMTP. The built-in email service sends only a few emails per hour.
2. **URL Configuration → Site URL**: set it to your website. Confirmation and password-reset links redirect there.

## Builds

### Codemagic (recommended for iOS)
`codemagic.yaml` has three workflows:

| Workflow | Output | Needs |
|---|---|---|
| `ios-unsigned` | `oNet-unsigned.ipa` (arm64) to sideload with Sideloadly or AltStore | nothing |
| `ios-testflight` | signed IPA, uploaded to TestFlight | Apple Developer account, an App Store Connect API key in Codemagic named `codemagic`, and the app `app.onet.social` created in App Store Connect |
| `android` | signed APK + AAB (for Google Play) | upload `keys/onet-release.jks` as the Android keystore `onet_keystore` (alias `onet`) |

Steps: sign in at codemagic.io with GitHub → **Add application** → pick this repo → it detects `codemagic.yaml` → **Start new build** → choose a workflow → download the file from the build's **Artifacts**.

### GitHub Actions
`.github/workflows/build.yml` builds an unsigned IPA (on macOS) and an APK on every push. Download them from the run's Artifacts.

### Locally
- Android: `npm run android:apk` (needs the Android SDK)
- iOS: `./scripts/build-ipa.sh` (needs a Mac with Xcode)

## Develop
```
npm install
npx cap sync          # copy www/ into the native projects
npx cap open android  # or: npx cap open ios
```
