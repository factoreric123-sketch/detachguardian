import type { BlogPostInput } from "../blog";

const post: BlogPostInput = {
  "slug": "kids-delete-reinstall-apps-reset-screen-time-iphone",
  "title": "Kids Deleting and Reinstalling Apps to Reset Screen Time on iPhone? How to Stop It (and the Home Screen Gap)",
  "metaTitle": "Kids Deleting Apps to Reset Screen Time? How to Stop It",
  "description": "Kids deleting and reinstalling apps to reset Screen Time on iPhone? Learn the settings that stop it, the Home Screen gap, and what to do when they fail.",
  "publishedDate": "2026-12-17",
  "updatedDate": "2026-12-17",
  "author": "Detach Guardian Team",
  "shortAnswer": "Some parents report that their kids reset a Screen Time limit by deleting an app and installing it again. The fix is to block deleting and installing apps in Screen Time, and to set a passcode your child does not know. There is also a gap: removing an app from the Home Screen is a separate action, and parents report that Screen Time does not stop it. Here is how to close what you can and what to do about the rest.",
  "published": true,
  "related": [
    "how-kids-bypass-screen-time-iphone-ios-27",
    "ios-27-screen-time-not-working",
    "forgot-screen-time-passcode-child-iphone",
    "block-youtube-shorts-child-iphone"
  ],
  "body": "## Why deleting an app can reset the limit\n\nOn Apple's own community forum, [one parent says](https://discussions.apple.com/thread/255833104) their kids get past the \"don't allow\" restrictions by deleting and downloading YouTube and a game each time, which resets the time for that app. Another thread is titled around a teenager who deletes and adds an app back so the restrictions do not work. These are parent reports, not a tested guarantee, and results can vary by iOS version. The lesson is the same either way: if your child can remove and reinstall an app, the limit is not safe.\n\n## Block deleting and installing apps\n\nPer [Apple's support page](https://support.apple.com/HT201304), you can stop your child from installing or deleting apps. Open Settings, tap Screen Time, then Content & Privacy Restrictions, then iTunes & App Store Purchases. Set Deleting Apps to Don't Allow. Next set Installing Apps to Don't Allow, which parents say makes the App Store disappear from the child's phone. If you want an app gone for good, delete it yourself on your child's phone first, then block installing so it cannot come back.\n\nNone of this holds without a Screen Time passcode. Set one that is different from your phone unlock code and never type it where your child can watch. Our guide on [what to do if you forget or lose the passcode](/blog/forgot-screen-time-passcode-child-iphone) covers the reset steps. Menu names can shift between iOS updates, so follow the labels on your own screen.\n\n## The Home Screen gap\n\nParents on Apple's forum report that even with Deleting Apps set to Don't Allow, a child can still remove an app from the Home Screen. One says Screen Time does not override it, and another says you can stop deleting from the device but not from the Home Screen. Those posts are from 2023, so test it on your own iPhone before relying on this. A removed app usually stays in the App Library, so your child can still find it. Treat Home Screen removal as a habit to talk about, not a setting you can lock.\n\n## When settings do not hold\n\nIf your child keeps finding ways around Screen Time, a physical lock removes most of the arguments. Detach Guardian runs on the child's iPhone (iOS 17 or later) with no Family Sharing and no child account. Social media, YouTube and games are pre-selected, and you can set schedules for school hours, homework and bedtime. A block ends early only when the Detach card is tapped on the back of the iPhone or the 6-digit admin code is entered. The child cannot ask for more time, and the app cannot be deleted during a block. The app is free to download and the card is a one-time $14.99.\n\nBe aware of the limits. Guardian uses Apple's Screen Time to choose apps, so it is not immune to every iOS bug, and it works on iPhone only. For more on the tricks kids use, read our guides on [how kids bypass Screen Time in iOS 27](/blog/how-kids-bypass-screen-time-iphone-ios-27) and [Screen Time problems in iOS 27](/blog/ios-27-screen-time-not-working). You can [download Detach Guardian on the App Store](https://apps.apple.com/us/app/detach-guardian-app-blocker/id6825975922).",
  "faq": [
    {
      "question": "Can kids reset Screen Time limits by deleting and reinstalling an app?",
      "answer": "Parents on Apple's forum report that they can, because reinstalling an app resets its time. We have not confirmed it on every iOS version. The safe answer is to block deleting and installing apps and set a Screen Time passcode."
    },
    {
      "question": "How do I stop my child from deleting apps on iPhone?",
      "answer": "Go to Settings, Screen Time, Content & Privacy Restrictions, iTunes & App Store Purchases, then set Deleting Apps to Don't Allow. Set a Screen Time passcode first, or your child can change the setting back."
    },
    {
      "question": "How do I stop my child from reinstalling apps?",
      "answer": "In the same menu, set Installing Apps to Don't Allow. Parents report this hides the App Store on the child's phone. To approve a new app later, switch the setting back temporarily, then block it again."
    },
    {
      "question": "Why can my child still remove apps from the Home Screen?",
      "answer": "Screen Time's Deleting Apps setting stops deleting from the device, but parents report it does not stop removing an app from the Home Screen. The app usually stays in the App Library. Test this on your own iPhone, since the reports are older."
    },
    {
      "question": "Does the Deleting Apps setting work without a Screen Time passcode?",
      "answer": "No. Without a passcode your child can open Screen Time and turn the restriction off. Use a passcode that is different from your phone unlock code, and keep it private."
    },
    {
      "question": "Should I delete a problem app myself instead?",
      "answer": "Yes, that is a common fix on Apple's forum. Delete the app on your child's phone, then set Installing Apps to Don't Allow so it cannot come back. You can undo the setting later if you change your mind."
    },
    {
      "question": "Does Ask to Buy help?",
      "answer": "Per Apple's forum, Ask to Buy requires permission for purchases made on a child's device in Family Sharing. Check Apple's page for exactly what it covers. It does not replace blocking deleting and installing apps."
    },
    {
      "question": "Can Detach Guardian stop my child using apps during a block?",
      "answer": "Guardian blocks the apps you choose during the schedules you set. A block ends early only with the Detach card or the 6-digit admin code, the child cannot ask for more time, and Guardian cannot be deleted during a block. It works on iPhone only."
    }
  ]
};

export default post;
