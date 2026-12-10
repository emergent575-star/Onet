#!/usr/bin/env bash
# Builds an unsigned 64-bit (arm64) oNet.ipa. Runs on macOS with Xcode + CocoaPods
# (Codemagic, GitHub Actions macOS runners, or your own Mac).
set -euo pipefail
cd "$(dirname "$0")/.."
ROOT="$PWD"
mkdir -p dist

echo "== Xcode: $(xcodebuild -version | head -1), CocoaPods: $(pod --version)"
npm ci
npx cap sync ios
(cd ios/App && pod install)

cd ios/App
LOG="$ROOT/dist/xcodebuild.log"
echo "== Archiving (full log: dist/xcodebuild.log)"
if ! xcodebuild -workspace App.xcworkspace -scheme App -configuration Release \
      -sdk iphoneos -destination 'generic/platform=iOS' \
      -archivePath build/oNet.xcarchive \
      ARCHS=arm64 ONLY_ACTIVE_ARCH=NO \
      CODE_SIGNING_ALLOWED=NO CODE_SIGNING_REQUIRED=NO CODE_SIGN_IDENTITY="" \
      ENABLE_USER_SCRIPT_SANDBOXING=NO \
      archive > "$LOG" 2>&1; then
  echo "== xcodebuild failed. Errors:"
  grep -nE "error:|fatal|Sandbox|deny\(|BUILD FAILED|ARCHIVE FAILED|xcconfig" "$LOG" | tail -60 || true
  echo "== Last 80 lines of the log:"
  tail -80 "$LOG"
  exit 1
fi

rm -rf build/Payload && mkdir -p build/Payload
cp -R build/oNet.xcarchive/Products/Applications/App.app build/Payload/
(cd build && zip -qry "$ROOT/dist/oNet.ipa" Payload)
lipo -info build/Payload/App.app/App
echo "== Built dist/oNet.ipa"
