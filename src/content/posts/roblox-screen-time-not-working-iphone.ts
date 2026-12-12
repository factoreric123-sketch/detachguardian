import type { BlogPostInput } from "../blog";

const post: BlogPostInput = {
  "slug": "roblox-screen-time-not-working-iphone",
  "title": "Roblox Screen Time Not Working on iPhone? Why Kids Keep Playing and How to Stop It",
  "metaTitle": "Roblox Screen Time Not Working on iPhone? Fixes",
  "description": "Screen Time limits not stopping Roblox on your child's iPhone? Learn the real causes, the iOS 27 fixes, and what to do when settings are not enough.",
  "publishedDate": "2026-12-08",
  "updatedDate": "2026-12-08",
  "author": "Detach Guardian Team",
  "shortAnswer": "If Roblox keeps running after your child's Screen Time limit ends, it is usually not a bug. In most cases the child used the option that ignores the limit, Roblox or Safari sits on the Always Allowed list, or the limit was set on the wrong category. Fix those three things and most cases stop. If they do not, the weak point is the limit itself, because Apple's Screen Time lets a child ask for more time or tap past a warning.",
  "published": true,
  "related": [
    "parental-controls-iphone-without-family-sharing",
    "ios-27-screen-time-not-working",
    "how-kids-bypass-screen-time-iphone-ios-27",
    "first-iphone-for-kids-parental-controls-setup-ios-27",
    "forgot-screen-time-passcode-child-iphone",
    "block-youtube-shorts-child-iphone"
  ],
  "body": "## Why Roblox seems to ignore Screen Time on iPhone\n\nParents on [Apple's own community forum](https://discussions.apple.com/thread/253532103) describe Roblox as the one app that slips past App Limits. One reply points to a simple cause: when time runs out, the child taps the option to ignore the limit for the rest of the day. That option asks for the Screen Time passcode, and many kids have watched a parent type it in or have simply guessed it. Parents also report workarounds such as changing the app's age rating, but those are reports from forum users, not guaranteed fixes.\n\n## Check the usual causes first\n\nStart with the passcode. Change your Screen Time passcode to one your child has never seen, and do not reuse your phone passcode. Next, open Always Allowed and make sure neither Roblox nor Safari is on the list, because Roblox also runs in a web browser. Then check that your limit covers the Games category and the Roblox app itself, and add a website limit for roblox.com. If your child's iPhone is part of Family Sharing, update every family device to iOS 27, since the new controls may not apply when versions are mixed.\n\n## Set a Roblox limit in iOS 27\n\nApple replaced App Limits with Time Allowances in iOS 27 and added Schedules for school and after-school hours. Open Settings, tap Screen Time, choose your child, and create a Time Allowance for Games or for Roblox directly. Then add a School and an After School schedule so play cannot start during homework. Menu names can shift slightly between updates, so follow the labels on your own screen.\n\n## Use Roblox's own parental controls too\n\nRoblox has its own daily screen time limit that a parent sets from a linked account. According to [Roblox's help page](https://en.help.roblox.com/hc/cs/articles/30428328969492-Managing-Screen-Time), once the limit is reached the child cannot use Roblox for the rest of the day. Because it belongs to the account and not to one phone, it is a useful second layer next to Apple's settings. Use both.\n\n## When settings are not enough\n\nScreen Time depends on a passcode and on a child not tapping past a warning. If that keeps failing, a physical lock removes the argument. Detach Guardian runs on the child's iPhone (iOS 17 or later) with no Family Sharing and no child account. Games, social media and YouTube are pre-selected, and you can set schedules for school, homework and bedtime. A block ends early only when the Detach card is tapped on the back of the iPhone or the 6-digit admin code is entered. The child cannot ask for more time, and the app cannot be deleted during a block. The app is free to download and the card is a one-time $14.99.\n\nBe aware of the limits. Guardian uses Apple's Screen Time to choose apps, so it is not immune to every iOS bug. It works on iPhone only, so it will not stop Roblox on a console, PC or tablet. For a fuller setup, read our guides on [parental controls on iPhone without Family Sharing](/blog/parental-controls-iphone-without-family-sharing) and [Screen Time problems in iOS 27](/blog/ios-27-screen-time-not-working). You can [download Detach Guardian on the App Store](https://apps.apple.com/us/app/detach-guardian-app-blocker/id6825975922).",
  "faq": [
    {
      "question": "Why is Roblox not stopping when my child's Screen Time limit ends?",
      "answer": "The most common reasons are that the child chose to ignore the limit using your passcode, Roblox or Safari is on the Always Allowed list, or the limit was set on the wrong category. Change your passcode, check Always Allowed, and set a Games allowance plus a website limit."
    },
    {
      "question": "How do I block Roblox completely on my child's iPhone?",
      "answer": "Set the Roblox time allowance to the lowest value, or put it in a schedule that is always on. To stop reinstalling, remove the app and set installing apps to Don't Allow in Content and Privacy Restrictions. Menu names may change in iOS 27, so follow your own screen."
    },
    {
      "question": "Is Roblox safe for kids?",
      "answer": "It depends on the child's age and your settings. Roblox has chat and user-made games, so strangers and mature content are possible. Use Roblox's parental controls, keep the account linked to yours, and talk with your child. No tool makes any platform fully safe."
    },
    {
      "question": "Can my child play Roblox in Safari to get around an app limit?",
      "answer": "Yes, if the browser is not limited. Roblox can run on roblox.com, so add a website limit for it, or keep Safari restricted. Check that Safari is not on the Always Allowed list."
    },
    {
      "question": "Does Roblox's own screen time limit work across devices?",
      "answer": "Roblox ties the limit to the account, so it should apply wherever your child signs in. Check Roblox's help page for how it works with your setup, and use it alongside Apple's settings, not instead of them."
    },
    {
      "question": "Does changing the age rating to 9+ stop Roblox?",
      "answer": "Some parents report this as a workaround on Apple's forum, but it is not a reliable fix and results vary by iOS version. Treat it as a patch for one app and not as a lasting control."
    },
    {
      "question": "How much Roblox time is reasonable for a child?",
      "answer": "There is no single number for every child. The American Academy of Pediatrics suggests building a family media plan around sleep, school, homework and offline time. Agree on limits with your child, then enforce them with settings."
    },
    {
      "question": "Can Detach Guardian block Roblox?",
      "answer": "Yes on your child's iPhone. Games are pre-selected, you can add schedules, and the child cannot ask for more time. A block ends only with the Detach card or the 6-digit admin code. It is iPhone only and relies on Apple's Screen Time to choose apps."
    }
  ]
};

export default post;
