# Answers for App Store Connect forms

**App privacy:** almost nothing is collected. Declare these two, for "App Functionality", not linked to the user, not used for tracking:
- User Content > Customer Support (letters sent from Profile, with no name)
- Usage Data > Other Usage Data (a daily count of phones that asked for news, with no id)
Everything else stays on the phone and is not collected.

**Looking things up:** when someone taps “Look it up online”, or turns on automatic look-up, the phone asks Wikipedia for a short topic such as “lucid dreams”. No name, birth detail or message is sent, and you receive nothing. Read Apple’s current definition of “collect” when you fill in the form, and declare “Search History” if you judge that it applies.

**Encryption:** No non-exempt encryption (set ITSAppUsesNonExemptEncryption to NO in Info.plist).

**Age rating:** answer honestly. Points to think about: tarot art includes Death, The Devil and swords (mild fantasy themes), and lessons touch on grief and wellbeing. There is no gambling and no web browsing. Say no to user-generated content and messaging: people cannot see or contact each other.

**Content rights:** art, music, interface sounds and text were made for this app. The guiding voices, breath, bowl and nature recordings are CC0 or public domain works by other people, named in the app under Practice > Whose voices are these? Wikipedia summaries are shown with a link and CC BY-SA credit, only when looked up. The astronomy library (MIT) and the fonts Fredoka and Nunito (Open Font License) allow this use. Keep their license files.
