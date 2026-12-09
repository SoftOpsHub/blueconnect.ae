import type { Dictionary, Doc } from "./types";

export const dict: Dictionary = {
  langName: "English",
  otherLangLabel: "العربية",
  nav: { support: "Support", terms: "Terms", privacy: "Privacy" },
  pageTitles: {
    support: "Help & Support",
    terms: "Terms & Conditions",
    privacy: "Privacy Policy",
    "community-guidelines": "Community Guidelines",
    "child-safety": "Child Safety Standards",
    "delete-account": "Delete Your Account",
  },
  skipToContent: "Skip to content",
  lastUpdated: "Last updated",
  onThisPage: "On this page",
  helpBanner: {
    title: "Need help with BlueConnect?",
    body: "Our support team answers every message. Email us and we will reply within 2 working days.",
    cta: "Visit the Help Centre",
  },
  contact: {
    title: "Contact support",
    emailLabel: "Email",
    responseTime: "We reply within 2 working days, Sunday to Thursday.",
    include: "To help us answer faster, please include:",
    includeList: [
      "The phone number on your BlueConnect account",
      "Your phone model and app version (Profile → Settings)",
      "A short description of the problem and a screenshot, if you can",
    ],
  },
  footer: {
    tagline: "Connect, play and win — together.",
    legal: "Legal",
    help: "Help",
    rights: "All rights reserved.",
  },
  store: {
    appStore: "App Store",
    appStoreSub: "Download on the",
    play: "Google Play",
    playSub: "Get it on",
  },
  home: {
    metaTitle: "BlueConnect — Connect, play and win",
    metaDescription:
      "BlueConnect is the community app for social posts, live streams, events, games and prize draws in the UAE. Download BlueConnect Fun on iPhone and Android.",
    eyebrow: "BlueConnect Fun",
    title: "Connect, play and win — together.",
    lead: "BlueConnect brings your community into one app. Share moments, watch live streams, join events, play games with friends and take part in prize draws.",
    featuresTitle: "Everything in one app",
    features: [
      {
        title: "Social feed",
        body: "Post photos and videos, follow people you like and see what is trending near you.",
      },
      {
        title: "Live streams",
        body: "Watch live sessions and events as they happen, and react with the community.",
      },
      {
        title: "Events & tickets",
        body: "Find events, register in a few taps and keep your tickets in the app.",
      },
      {
        title: "Games",
        body: "Play Ludo and other games with friends or with players online.",
      },
      {
        title: "Prize draws",
        body: "Take part in campaigns and prize draws. Winners are announced in the app.",
      },
      {
        title: "Safe by design",
        body: "Report or block anyone in two taps. Our team reviews every report.",
      },
    ],
    languagesTitle: "Use it in your language",
    languagesBody:
      "BlueConnect is available in English, Arabic, Urdu, Hindi, Bengali, Nepali, Tagalog and Chinese.",
    helpTitle: "Help, privacy and your account",
    helpBody:
      "Find answers, read our policies or learn how to delete your account.",
  },
  support: {
    faqTitle: "Frequently asked questions",
    moreTitle: "Policies and account",
    faqs: [
      {
        q: "I did not receive my verification code (OTP).",
        a: [
          {
            ul: [
              "Check that you entered your phone number with the correct country code.",
              "Wait 60 seconds, then tap **Resend code**.",
              "Make sure your phone has signal and can receive SMS messages.",
              "If you still do not receive the code, email support@blueconnect.ae with your phone number.",
            ],
          },
        ],
      },
      {
        q: "How do I change my profile, photo or language?",
        a: [
          {
            p: "Open the **Profile** tab. Tap your photo or details to edit them. To change the app language, open **Profile → Settings → Language**.",
          },
        ],
      },
      {
        q: "How do I report a post, a comment or a user?",
        a: [
          {
            p: "Tap the **⋯** (more) button on the post, comment or profile, then tap **Report**. Choose a reason and send. Our moderation team reviews every report. Content that breaks our [Community Guidelines](/community-guidelines/) is removed.",
          },
        ],
      },
      {
        q: "How do I block someone?",
        a: [
          {
            p: "Open the person's profile, tap **⋯**, then tap **Block User**. They can no longer message you or see your profile, and they are not told that you blocked them. You can unblock them at any time from the same menu.",
          },
        ],
      },
      {
        q: "How do prize draws work?",
        a: [
          {
            p: "Open an active campaign and tap **Participate Now**. Each campaign shows its own rules, dates and prizes. Some draws need your location to confirm that you are eligible. We contact winners by the phone number on their account.",
          },
        ],
      },
      {
        q: "A live stream or video does not play.",
        a: [
          {
            ul: [
              "Check your internet connection. Wi-Fi or a strong mobile signal works best.",
              "Close the app completely and open it again.",
              "Update BlueConnect Fun to the latest version from the App Store or Google Play.",
            ],
          },
        ],
      },
      {
        q: "I do not receive notifications.",
        a: [
          {
            p: "Allow notifications for BlueConnect Fun in your phone settings. On iPhone: **Settings → Notifications → BlueConnect Fun**. On Android: **Settings → Apps → BlueConnect Fun → Notifications**.",
          },
        ],
      },
      {
        q: "How do I delete my account?",
        a: [
          {
            p: "You can delete your account in the app at **Profile → Settings → Delete Account**. See [Delete your account](/delete-account/) for the full steps and what happens to your data.",
          },
        ],
      },
    ],
  },
  notFound: {
    title: "Page not found",
    body: "The page you are looking for does not exist or has moved.",
    home: "Go to the home page",
  },
  share: {
    title: "Open this in BlueConnect",
    body: "Someone shared this with you on BlueConnect. Get the free app to see it.",
    hint: "Already have the app? Go back to the chat and tap the link again. It opens in the app.",
  },
};

export const terms: Doc = {
  title: "Terms & Conditions",
  summary:
    "These terms explain the rules for using the BlueConnect Fun app and the blueconnect.ae website. Please read them before you create an account.",
  sections: [
    {
      id: "about",
      title: "1. About these terms",
      blocks: [
        {
          p: 'BlueConnect ("BlueConnect", "we", "us" or "our") operates the BlueConnect Fun mobile app and the website blueconnect.ae (together, the "Service").',
        },
        {
          p: "When you create an account or use the Service, you agree to these Terms & Conditions, our [Privacy Policy](/privacy/) and our [Community Guidelines](/community-guidelines/). If you do not agree, do not use the Service.",
        },
      ],
    },
    {
      id: "support",
      title: "2. Help and support",
      blocks: [
        {
          p: "If you have a question or a problem, contact us at support@blueconnect.ae or visit our [Help Centre](/support/). We reply within 2 working days.",
        },
      ],
    },
    {
      id: "eligibility",
      title: "3. Who can use BlueConnect",
      blocks: [
        {
          ul: [
            "You must be at least 18 years old.",
            "You must have a valid mobile phone number that you own or are allowed to use.",
            "You must be allowed to use the Service under the laws that apply to you.",
            "You must not use the Service if we have suspended or removed your account before.",
          ],
        },
      ],
    },
    {
      id: "account",
      title: "4. Your account",
      blocks: [
        {
          p: "You sign in with your phone number and a one-time verification code (OTP). You are responsible for everything that happens on your account.",
        },
        {
          ul: [
            "Give true and current information, including your name and phone number.",
            "Do not share your verification codes with anyone. BlueConnect staff will never ask for them.",
            "Do not create accounts for other people, fake accounts or more than one personal account.",
            "Tell us at once at support@blueconnect.ae if you think someone else has access to your account.",
          ],
        },
      ],
    },
    {
      id: "content",
      title: "5. Your content",
      blocks: [
        {
          p: 'You can post photos, videos, comments, reviews and live streams ("Your Content"). You keep ownership of Your Content.',
        },
        {
          p: "You give BlueConnect a worldwide, non-exclusive, royalty-free licence to host, store, copy, display, adapt (for example, resize or compress) and distribute Your Content so that we can run, improve and promote the Service. This licence ends when you delete the content or your account, except where other users have already shared it or where we must keep it by law.",
        },
        {
          p: "You confirm that you own Your Content or have permission to post it, and that it does not break these terms or the law.",
        },
      ],
    },
    {
      id: "rules",
      title: "6. Rules of conduct",
      blocks: [
        {
          p: "You must follow our [Community Guidelines](/community-guidelines/). In particular, you must not:",
        },
        {
          ul: [
            "Post content that is illegal, sexual, violent, hateful, threatening or harassing.",
            "Post any content that sexualises or endangers children. We report this to the authorities.",
            "Pretend to be another person or organisation.",
            "Post spam, scams, false information or unauthorised advertising.",
            "Break the privacy, copyright or other rights of other people.",
            "Cheat in games or prize draws, or use bots, scripts or several accounts to get an advantage.",
            "Try to access, copy, reverse-engineer, overload or disrupt the Service or its systems.",
          ],
        },
      ],
    },
    {
      id: "moderation",
      title: "7. Reports, moderation and enforcement",
      blocks: [
        {
          p: "Anyone can report content or users in the app. Our team reviews reports and acts on content that breaks these terms, usually within 24 hours.",
        },
        {
          p: "We may remove content, limit features, suspend or close an account, or cancel a prize if a user breaks these terms. Where the law requires it, we report illegal content to the authorities. If you think we made a mistake, email support@blueconnect.ae.",
        },
      ],
    },
    {
      id: "draws",
      title: "8. Campaigns, prize draws and rewards",
      blocks: [
        {
          ul: [
            "Each campaign or prize draw has its own rules, dates, prizes and eligibility conditions. These are shown in the app. The campaign rules apply together with these terms.",
            "Some draws are open only to people in a specific area. We may use your location to confirm eligibility.",
            "We contact winners by the phone number on their account. If we cannot reach a winner or confirm eligibility within the time stated in the campaign rules, we may choose another winner.",
            "We may announce a winner's display name and profile photo in the app.",
            "Prizes cannot be exchanged for cash unless the campaign rules say so. Winners are responsible for any taxes or fees that apply to them.",
            "Apple and Google are not sponsors of, and are not involved in, any campaign or prize draw.",
          ],
        },
      ],
    },
    {
      id: "events",
      title: "9. Events, tickets and live streams",
      blocks: [
        {
          p: "Events listed in the app may be run by BlueConnect or by partners. The organiser's terms apply to the event itself. Tickets are personal and you must not resell them unless the event rules allow it. Live streams can end or change without notice.",
        },
      ],
    },
    {
      id: "games",
      title: "10. Games",
      blocks: [
        {
          p: "Games in the app are for entertainment. Game points, coins or ranks have no cash value and you cannot transfer or sell them. We may reset or change them to keep games fair.",
        },
      ],
    },
    {
      id: "ip",
      title: "11. Our intellectual property",
      blocks: [
        {
          p: "The Service, the BlueConnect name, logos, design and software belong to BlueConnect or its licensors. We give you a personal, non-transferable, revocable licence to use the app for personal, non-commercial purposes. You must not copy, sell or modify the Service.",
        },
      ],
    },
    {
      id: "third-party",
      title: "12. Third-party services and app stores",
      blocks: [
        {
          p: "The Service uses services from other companies, for example Apple, Google, hosting providers and live streaming providers. Their terms may also apply.",
        },
        {
          p: "If you downloaded the app from the Apple App Store, you also agree that: these terms are between you and BlueConnect, not Apple; Apple has no duty to provide maintenance or support for the app; Apple is not responsible for any claims about the app; and Apple and its subsidiaries are third-party beneficiaries of these terms and may enforce them against you.",
        },
      ],
    },
    {
      id: "availability",
      title: "13. Changes and availability",
      blocks: [
        {
          p: "We work to keep the Service available and safe, but we cannot promise that it will always be available or free of errors. We may add, change or remove features at any time.",
        },
      ],
    },
    {
      id: "liability",
      title: "14. Disclaimers and limitation of liability",
      blocks: [
        {
          p: 'We provide the Service "as is" and "as available". To the extent the law allows, BlueConnect is not liable for indirect or consequential losses, for loss of data or profits, or for content that other users post.',
        },
        {
          p: "Nothing in these terms limits any liability that cannot be limited by law.",
        },
      ],
    },
    {
      id: "ending",
      title: "15. Ending your use of the Service",
      blocks: [
        {
          p: "You can stop using the Service and [delete your account](/delete-account/) at any time. We may suspend or close your account if you break these terms or if we must do so by law.",
        },
      ],
    },
    {
      id: "changes",
      title: "16. Changes to these terms",
      blocks: [
        {
          p: 'We may update these terms. We will change the "Last updated" date at the top of this page. If a change is important, we will tell you in the app before it applies. If you continue to use the Service after a change, you accept the new terms.',
        },
      ],
    },
    {
      id: "law",
      title: "17. Governing law",
      blocks: [
        {
          p: "These terms are governed by the laws of the United Arab Emirates. The competent courts of the United Arab Emirates have jurisdiction over any dispute. If the English and Arabic versions of these terms differ, the English version applies.",
        },
      ],
    },
    {
      id: "contact",
      title: "18. Contact us",
      blocks: [
        {
          p: "Email: support@blueconnect.ae — Help Centre: [blueconnect.ae/support](/support/)",
        },
      ],
    },
  ],
};

export const privacy: Doc = {
  title: "Privacy Policy",
  summary:
    "This policy explains what personal data BlueConnect collects when you use the BlueConnect Fun app and blueconnect.ae, why we collect it, and the choices you have.",
  sections: [
    {
      id: "who",
      title: "1. Who we are",
      blocks: [
        {
          p: 'BlueConnect ("we", "us") operates the BlueConnect Fun app and blueconnect.ae. We are responsible for your personal data. For any privacy question, email support@blueconnect.ae.',
        },
      ],
    },
    {
      id: "collect",
      title: "2. Data we collect",
      blocks: [
        { p: "**Data you give us:**" },
        {
          ul: [
            "Account data: your mobile phone number, name, username and profile photo.",
            "Profile data: age, nationality, interests, occupation and the city or area you choose.",
            "Content: posts, photos, videos, comments, likes, reviews, live streams and messages that you create or send.",
            "Activity: events you register for, tickets, campaigns and prize draws you join, games you play, and people you follow or block.",
            "Support and safety: messages you send to our support team, and reports you make about content or users.",
          ],
        },
        { p: "**Data we collect automatically:**" },
        {
          ul: [
            "Device data: device model, operating system, app version, language and a push-notification token.",
            "Usage data: screens you open, content you view and how long you watch videos. We use this to run features such as the trending feed.",
            "Crash and performance data: technical logs when the app crashes or runs slowly.",
            "Location: your precise location, only while you use the app and only if you allow it. We use it for nearby content, event registration, live sessions and prize-draw eligibility. We do not track your location in the background.",
          ],
        },
        { p: "**Device permissions:**" },
        {
          ul: [
            "Camera and microphone: only when you take a photo, record a video or go live.",
            "Photos: only the photos and videos you choose to upload.",
            "Notifications: to tell you about activity, events and results.",
          ],
        },
        {
          p: "You can turn off any permission in your phone settings. Some features will not work without it.",
        },
      ],
    },
    {
      id: "use",
      title: "3. How we use your data",
      blocks: [
        {
          ul: [
            "To create your account and verify your phone number.",
            "To show your profile and content to other users, and to build your feed.",
            "To run events, tickets, games, campaigns and prize draws, and to contact winners.",
            "To send notifications that you can turn off at any time.",
            "To keep the Service safe: review reports, remove harmful content, and prevent fraud, cheating and abuse.",
            "To fix problems and improve the Service, using analytics and crash reports.",
            "To answer your support requests.",
            "To obey the law and respond to lawful requests from authorities.",
          ],
        },
        {
          p: "We do **not** sell your personal data. We do **not** use your location for advertising.",
        },
      ],
    },
    {
      id: "legal-basis",
      title: "4. Legal basis",
      blocks: [
        {
          p: "We process your data to provide the Service you asked for (our contract with you), for our legitimate interests (such as safety and improving the Service), to obey legal duties, and with your consent (for example, for location and notifications). You can withdraw consent at any time in your phone settings.",
        },
      ],
    },
    {
      id: "share",
      title: "5. Who we share data with",
      blocks: [
        {
          ul: [
            "Other users: your profile, posts, comments, likes and live streams are visible to other users. Winners' display names and photos may be shown in the app.",
            "Service providers who work for us under contract: cloud hosting and storage, Google Firebase (sign-in, notifications, remote settings and crash reports), SMS providers for verification codes, and live streaming providers. They may only use your data to provide their service to us.",
            "Event and campaign partners: only the data needed to deliver a ticket or a prize, for example the winner's name and phone number.",
            "Authorities: when the law requires it, or to protect the safety of a person.",
            "A buyer or successor, if BlueConnect is merged or sold. Your data stays protected by this policy.",
          ],
        },
      ],
    },
    {
      id: "transfers",
      title: "6. International transfers",
      blocks: [
        {
          p: "Some of our service providers store or process data outside the United Arab Emirates. When this happens, we use safeguards that the law requires to protect your data.",
        },
      ],
    },
    {
      id: "retention",
      title: "7. How long we keep data",
      blocks: [
        {
          ul: [
            "We keep your account data while your account is active.",
            "When you delete your account, we delete or anonymise your personal data within 30 days.",
            "We keep some records longer only when the law requires it or to resolve disputes, for example prize-draw records and records of serious safety violations.",
            "Backups are deleted on a rolling basis within 90 days.",
          ],
        },
      ],
    },
    {
      id: "rights",
      title: "8. Your rights and choices",
      blocks: [
        {
          p: "Depending on the law that applies to you, including the UAE Personal Data Protection Law, you can ask to:",
        },
        {
          ul: [
            "Access a copy of your personal data.",
            "Correct data that is wrong. You can edit most of your profile in the app.",
            "Delete your data. You can [delete your account](/delete-account/) in the app at any time.",
            "Object to or limit some processing, or withdraw your consent.",
            "Receive your data in a portable format.",
          ],
        },
        {
          p: "To make a request, email support@blueconnect.ae and include the phone number on your account. We answer within 30 days. We may ask you to confirm your identity first.",
        },
      ],
    },
    {
      id: "security",
      title: "9. Security",
      blocks: [
        {
          p: "We use encryption in transit (HTTPS), access controls and monitoring to protect your data. No system is 100% secure, so please keep your phone and verification codes safe.",
        },
      ],
    },
    {
      id: "children",
      title: "10. Children",
      blocks: [
        {
          p: "BlueConnect is only for people aged 18 and over. We do not knowingly collect data from children. If you think a child has an account, email support@blueconnect.ae and we will delete it. See our [Child Safety Standards](/child-safety/).",
        },
      ],
    },
    {
      id: "changes",
      title: "11. Changes to this policy",
      blocks: [
        {
          p: 'We may update this policy. We will change the "Last updated" date at the top of this page, and tell you in the app about important changes.',
        },
      ],
    },
    {
      id: "contact",
      title: "12. Contact us",
      blocks: [{ p: "Email: support@blueconnect.ae" }],
    },
  ],
};

export const communityGuidelines: Doc = {
  title: "Community Guidelines",
  summary:
    "We want BlueConnect to be a safe and positive space for everyone. These guidelines apply to everything you post, share, stream or send in the app.",
  sections: [
    {
      id: "not-allowed",
      title: "What is not allowed",
      blocks: [
        {
          ul: [
            "Harassment, bullying, threats or hateful language.",
            "Nudity or sexual content.",
            "Any content that sexualises, exploits or endangers children. We have zero tolerance for this. See our [Child Safety Standards](/child-safety/).",
            "Violence, or content that promotes self-harm or dangerous acts.",
            "Discrimination because of race, religion, nationality, gender, disability or any other characteristic.",
            "Illegal content or activity, including drugs, weapons and gambling for money.",
            "Scams, fraud, spam and false or misleading information.",
            "Pretending to be another person, brand or organisation.",
            "Sharing another person's private information without their permission.",
            "Content that disrespects religion, cultural values or public morals in the UAE.",
            "Content that you do not have the right to share, for example copyrighted videos or music.",
          ],
        },
      ],
    },
    {
      id: "fair-play",
      title: "Fair play",
      blocks: [
        {
          p: "Do not cheat in games, campaigns or prize draws. Do not use bots, scripts, fake accounts or several accounts to get likes, followers or entries.",
        },
      ],
    },
    {
      id: "report",
      title: "How to report",
      blocks: [
        {
          ol: [
            "Tap **⋯** on the post, comment, live stream or profile.",
            "Tap **Report** and choose a reason.",
            "Send the report. The person is not told who reported them.",
          ],
        },
        {
          p: "You can also block any user. You can email support@blueconnect.ae at any time.",
        },
      ],
    },
    {
      id: "enforcement",
      title: "What we do",
      blocks: [
        {
          p: "Our moderation team reviews reports, usually within 24 hours. Content that breaks these guidelines is removed. Repeated or serious violations can lead to account restrictions or permanent removal. We report illegal content to the authorities.",
        },
      ],
    },
  ],
};

export const childSafety: Doc = {
  title: "Child Safety Standards",
  summary:
    "BlueConnect has zero tolerance for child sexual abuse and exploitation (CSAE). This page explains our standards and how to report a concern.",
  sections: [
    {
      id: "standards",
      title: "Our standards",
      blocks: [
        {
          ul: [
            "BlueConnect is only for people aged 18 and over.",
            "We prohibit any content or behaviour that sexualises, grooms, exploits or endangers children, including child sexual abuse material (CSAM).",
            "We prohibit any attempt to contact a child for a sexual purpose, or to arrange to meet a child.",
          ],
        },
      ],
    },
    {
      id: "report",
      title: "How to report",
      blocks: [
        {
          ul: [
            "In the app: tap **⋯** on the content or profile, then tap **Report**.",
            "By email: support@blueconnect.ae. Write **Child safety** in the subject line.",
          ],
        },
        {
          note: "If a child is in immediate danger, call the police first. In the UAE, call 999.",
        },
      ],
    },
    {
      id: "action",
      title: "What we do",
      blocks: [
        {
          ul: [
            "We review child-safety reports with the highest priority.",
            "We remove the content and permanently ban the accounts involved.",
            "We keep the evidence that the law requires and report it to the relevant authorities, including the police in the United Arab Emirates and, where applicable, the National Center for Missing & Exploited Children (NCMEC).",
            "We co-operate with law enforcement investigations.",
          ],
        },
      ],
    },
    {
      id: "contact",
      title: "Child safety contact",
      blocks: [
        {
          p: "Our designated contact for child-safety matters is available at support@blueconnect.ae.",
        },
      ],
    },
  ],
};

export const deleteAccount: Doc = {
  title: "Delete Your Account",
  summary:
    "You can delete your BlueConnect Fun account and your personal data at any time, directly in the app or by email.",
  sections: [
    {
      id: "in-app",
      title: "Delete your account in the app",
      blocks: [
        {
          ol: [
            "Open the BlueConnect Fun app and sign in.",
            "Tap the **Profile** tab.",
            "Tap **Settings**.",
            "Tap **Delete Account**.",
            "Read the message, then tap **Delete Account** to confirm.",
            "Enter the verification code (OTP) that we send to your phone.",
          ],
        },
        { p: "Your account is deleted and you are signed out." },
      ],
    },
    {
      id: "by-email",
      title: "Can't open the app?",
      blocks: [
        {
          p: "Email support@blueconnect.ae from any address with the subject **Delete my account**. Include the phone number on your account. We will verify that the account is yours, then delete it and confirm by email within 7 days.",
        },
      ],
    },
    {
      id: "what-is-deleted",
      title: "What we delete",
      blocks: [
        {
          ul: [
            "Your profile: name, username, photo, age, nationality, interests and occupation.",
            "Your posts, photos, videos, comments, likes and reviews.",
            "Your followers and following lists, event registrations and game history.",
            "Your phone number and sign-in data.",
          ],
        },
        {
          p: "We delete or anonymise this data within 30 days. Backups are removed within 90 days.",
        },
      ],
    },
    {
      id: "what-is-kept",
      title: "What we may keep",
      blocks: [
        {
          ul: [
            "Prize-draw and campaign records, where the law requires them.",
            "Records of serious safety violations, to prevent the same person from coming back and to support law enforcement.",
            "Anonymous, aggregated statistics that cannot identify you.",
          ],
        },
      ],
    },
    {
      id: "note",
      title: "Before you delete",
      blocks: [
        {
          note: "Deleting your account is permanent. You cannot restore your account, content or prizes later. If you only want a break, you can sign out instead.",
        },
      ],
    },
  ],
};
