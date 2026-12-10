#!/usr/bin/env bash
# Builds an unsigned 64-bit (arm64) oNet.ipa. Must run on macOS with Xcode + CocoaPods.
set -euo pipefail
cd "$(dirname "$0")/.."
npm ci
npx cap sync ios
cd ios/App
xcodebuild -workspace App.xcworkspace -scheme App -configuration Release \
  -sdk iphoneos -destination 'generic/platform=iOS' ARCHS=arm64 ONLY_ACTIVE_ARCH=NO \
  -archivePath build/oNet.xcarchive \
  CODE_SIGNING_ALLOWED=NO CODE_SIGNING_REQUIRED=NO CODE_SIGN_IDENTITY="" archive
rm -rf build/Payload && mkdir -p build/Payload
cp -R build/oNet.xcarchive/Products/Applications/App.app build/Payload/
(cd build && zip -qry ../../../dist/oNet.ipa Payload)
lipo -info build/Payload/App.app/App
echo "Built dist/oNet.ipa"
