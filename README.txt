MAHAKUMBH 2028 - ANDROID DEMO PROJECT

What is included:
- Splash screen artwork supplied in this chat.
- MK28 artwork cropped from the supplied logo-editor screenshot for the launcher icon.
- A native React Native home screen inspired by your reference: search, five service cards, and bottom navigation.
- Demo interactions: search filters the cards; tapping cards or non-Home tabs shows a preview message.

IMPORTANT:
This ZIP is the complete starter project/source, NOT an APK. This environment cannot authenticate to an Expo account or run Expo's remote Android build on your behalf, so I cannot truthfully attach a compiled APK yet.

To create the APK using only your Android phone:
1. Create/sign in to an Expo account at https://expo.dev/
2. Upload this project ZIP to a cloud coding workspace that supports Node.js/terminal, or use a trusted helper with a computer to run the commands below.
3. In the project folder run:
   npm install
   npx eas-cli login
   npx eas-cli build:configure
   npx eas-cli build --platform android --profile preview
4. When the cloud build finishes, open the APK build link on your Android phone and install it. Android may ask you to allow installation from that browser.

The current app is a visual concept/demo only. It does not yet contain live temple, hotel, food, transport, map, emergency, or booking data.
