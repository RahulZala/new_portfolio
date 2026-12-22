// All editable site content lives here.
export const site = {
  name: 'Rahul Zala',
  roles: 'Founder • Cross-Platform App Developer • Full-Stack API Developer • Product Manager',
  status: 'Founder • Android, iOS & Flutter • Full-Stack APIs • Product Manager',
  headline: 'Building Cross-Platform Apps and Full-Stack Products for Real-World Problems.',
  intro: 'Cross-platform app developer for Android and iOS using Flutter, and full-stack API developer with hands-on experience in product management, backend development, deployment, and end-to-end product delivery.',
  zepgoLine: 'Founder of ZepGo and Co-Founder of Koli Saptapadi, building products for mobility and the matrimonial space.',
  location: 'Ahmedabad, Gujarat, India',
  email: 'zalarahul000@gmail.com',
  linkedin: 'https://www.linkedin.com/in/rahul-zala/',
  github: 'https://github.com/RahulZala',
  // Change this one line when you move to a custom domain (canonical, sitemap, OG, llms.txt all follow it).
  siteUrl: 'https://rahulzala.netlify.app',
  updated: '2026-12-22', // sitemap <lastmod>: update when content changes
  images: {
    profile: '/per-800.webp', profileSmall: '/per-480.webp', profileAlt: 'Portrait of Rahul Zala, Co-Founder and Technology Lead at Appora Technologies and founder of ZepGo',
    zepgoLogo: '/zepgo-logo.webp', koliLogo: '/koli-saptapadi-logo.webp', og: '/og-image.jpg',
  },
}

export const about = [
  'I build cross-platform mobile applications for Android and iOS with Flutter, alongside native Android products. My full-stack work spans backend and API development with PHP and Node.js/Express, database integration, deployment, production management, debugging, and ongoing maintenance.',
  'I work across the complete product lifecycle — requirements, architecture, Android/Flutter development, backend/API development, database integration, third-party integrations, testing, deployment, production debugging, maintenance, and continuous improvement.',
  'I started as a freelance software developer in 2021, moved into professional Android development, progressed into team leadership for enterprise Android projects, and since December 2026 have been Co-Founder and Technology Lead at Appora Technologies.',
]
export const aboutTags = ['Android','iOS','Flutter','Cross-Platform Development','Full-Stack API Development','Product Management','Kotlin Multiplatform','Product Engineering','PHP','REST APIs','Node.js','Express.js','MySQL','SQLite','Firebase','API Integration','Kotlin','Java','Jetpack Compose','Compose Multiplatform','Dart','MVVM','Clean Architecture','Coroutines / Flow','Room / SQLDelight','Retrofit','Hilt / Dagger','CI/CD']

export const zepgo = {
  title: 'Founder — ZepGo',
  subtitle: 'Founder leading Technology, Operations & Business at ZepGo',
  body: [
    'Founder of ZepGo, an electric mobility company serving intra-city and inter-city transportation, overseeing technology, day-to-day operations, and business management.',
    'Manage customer and driver segments, operational workflows, and company compliance while guiding product and platform development.',
    'Implement ONDC platform capabilities and a comprehensive CMS, while supporting marketing, mobile apps, backend integrations, deployments, and ongoing service operations.',
  ],
  focus: ['Electric mobility','Intra-city & inter-city transportation','Customer & driver operations','Company compliance','Business operations','Marketing & growth','ONDC platform implementation','Comprehensive CMS','Booking','EV operations','Scalable digital systems'],
  ctaLabel: 'Explore ZepGo',
  ctaUrl: 'https://zepgo.co.in',
}

export const koliSaptapadi = {
  title: 'Co-Founder — Koli Saptapadi',
  website: 'https://kolisaptapadi.netlify.app/',
  body: [
    'Co-Founder and technology contributor at Koli Saptapadi, a matrimonial platform with a mobile application ecosystem.',
    'Contribute as an Android app developer across product features, backend/API integration, deployment, production maintenance, and ongoing product improvements.',
  ],
  focus: ['Matrimonial Platform', 'Product Development', 'Mobile Apps', 'Backend Integration', 'Deployment & Maintenance'],
  ctaLabel: 'Visit Koli Saptapadi',
}

export const appora = {
  title: 'Co-Founder — Appora Technologies',
  subtitle: 'Co-Founder & Technology Lead',
  website: 'https://apporatechnologies.com/',
  logo: '/appora-logo.jpeg',
  body: [
    'Co-Founder and Technology Lead at Appora Technologies, shaping technology strategy and guiding full-stack development and product engineering.',
    'Working on AI solutions and building practical technology products for the company and its clients.',
  ],
  focus: ['Technology Strategy', 'Full-Stack Development', 'Product Engineering', 'AI Solutions'],
  ctaLabel: 'Visit Appora Technologies',
}

export const experience = [
  { role: 'Mobile Tech Lead', org: 'XcelTec Interactive Pvt. Ltd.', period: 'May 2026 – September 2026',
    points: ['Leading a team of Android, Flutter and KMP developers: system architecture, code reviews and mentoring.','Android → Kotlin Multiplatform and Compose Desktop migration, keeping feature parity and shared business logic.','Enterprise POS, Kiosk and KDS with offline synchronization, payment integration, thermal printing and real-time communication.','Compose Multiplatform apps for mobile and desktop, delivered with CI/CD and Agile practices.'] },
  { role: 'Android Team Lead', org: 'XcelTec Interactive Pvt. Ltd.', period: 'July 2023 – April 2026',
    points: ['Enterprise Android apps in Kotlin, Java, Jetpack Compose, MVVM, Coroutines, Room, Retrofit and Firebase.','Offline-first architecture, payment gateways, WebSocket communication, barcode/QR scanning and background sync.','POS, Kiosk, KDS, food ordering, healthcare and education domains.'] },
  { role: 'Jr. Android Developer', org: 'Zignuts Technolab Pvt. Ltd.', period: 'January 2022 – July 2023',
    points: ['Native Android apps in Java and Kotlin, plus professional cross-platform application development with Flutter and Dart.'] },
  { role: 'Freelance Software Developer', org: 'Self-employed', period: '2021',
    points: ['Web (HTML, CSS, JavaScript, PHP, MySQL) and Android (Java, SQLite, Retrofit, MVC) projects.'] },
]

export const skills = [
  { name: 'Mobile App Development', items: ['Android','iOS','Flutter','Kotlin','Java','Jetpack Compose'] },
  { name: 'Multiplatform', items: ['Kotlin Multiplatform','Compose Multiplatform','Compose Desktop'] },
  { name: 'Backend Development', items: ['PHP','REST APIs','Node.js','Express.js','Laravel','Retrofit'] },
  { name: 'Database & Services', items: ['MySQL','SQLite','Firebase','API Integration','Room','SQLDelight','MongoDB','Realm'] },
  { name: 'Deployment & Production Management', items: ['Application deployment','Backend deployment','Server configuration','Production debugging','Release management','Maintenance'] },
  { name: 'Architecture & Engineering', items: ['MVVM','Clean Architecture','Coroutines','Flow','Git','GitHub','GitLab','Bitbucket','CI/CD','Agile / Scrum','JUnit','Espresso'] },
  { name: 'End-to-End Product Management', items: ['Product development','Android development','Flutter development','PHP backend','Node.js / Express backend','API integration','Database integration','Deployment','Production management','Debugging','Maintenance','Technical management'] },
]

export const projects = [
  { group: 'Enterprise & POS', items: [
    { name: 'Truffle POS', tech: 'Android', desc: 'Food ordering application for restaurants, including a customizable India edition.', links: [{ label: 'Play Store', url: 'https://play.google.com/store/apps/details?id=com.trufflepos.app' }] },
    { name: 'Truffle KDS', tech: 'Kotlin', desc: 'Kitchen display and cloud kitchen platform.', caps: 'Pusher real-time updates, TCP/IP thermal kitchen & receipt printing', links: [{ label: 'Play Store', url: 'https://play.google.com/store/apps/details?id=com.trufflekds' }] },
    { name: 'Truffle Kiosk', tech: 'Kotlin', desc: 'Self-service food ordering for restaurants.', caps: 'Datacap and Elavon hardware payments, ITC payment, thermal printing', links: [{ label: 'Play Store', url: 'https://play.google.com/store/apps/details?id=com.trufflekiosk.app' }] },
    { name: 'Truffle User', tech: 'Kotlin', desc: 'Food ordering app with table reservation.', caps: 'Datacap & Monarch payments, ITC, FCM, Pusher', links: [{ label: 'Play Store', url: 'https://play.google.com/store/apps/details?id=com.truffleuser.app' }] },
    { name: 'Chfbites User / KDS', tech: 'Kotlin', desc: 'Online food ordering and cloud kitchen apps.', caps: 'Cardknox payments, webhook order tracking, Pusher, thermal printing', links: [
      { label: 'User App', url: 'https://play.google.com/store/apps/details?id=com.user.chefbites' },
      { label: 'KDS App', url: 'https://play.google.com/store/apps/details?id=com.kds.chefbites' },
    ] },
  ]},
  { group: 'Education', items: [
    { name: 'ES Student Portal', tech: 'Kotlin, Hilt, MVVM', desc: 'Portal for progress reports, attendance, results, study material, schedules, entry tests and chat.', caps: 'Navigation Component, Media3, FCM, Crashlytics', links: [{ label: 'Play Store', url: 'https://play.google.com/store/apps/details?id=com.esdubai.student.app' }] },
    { name: 'ES Camps', tech: 'Java, RxJava, MVC', desc: 'School trip itineraries, accommodation, emergency contacts and map locations.', links: [{ label: 'Play Store', url: 'https://play.google.com/store/apps/details?id=com.essummercamp' }] },
    { name: 'Adhyayan OTC', tech: 'Flutter, GetX', desc: 'Cross-platform education app with video lessons, e-content, quizzes and courses.', links: [{ label: 'Play Store', url: 'https://play.google.com/store/apps/details?id=com.adhyayan.otc' }] },
  ]},
  { group: 'Healthcare', items: [
    { name: 'MyCare Patient & Doctor', tech: 'Java, MVC', desc: 'Connects patients with doctors, hospitals, pharmacies and laboratories; customized for multiple countries.', links: [{ label: 'Play Store', url: 'https://play.google.com/store/apps/details?id=com.mycarepatient_india' }] },
  ]},
  { group: 'AI / ML', items: [
    { name: 'Vinora', tech: 'Kotlin, MVVM, Navigation Graph', desc: 'Wine app with AI-based detection that returns wine details.', links: [{ label: 'Play Store', url: 'https://play.google.com/store/apps/details?id=com.vinora' }] },
  ]},
  { group: 'Other applications', items: [
    { name: 'OXYGENE', tech: 'Java, RxJava', desc: 'Snow-day planning: lessons, bookings and equipment rentals. Sole app developer.', caps: 'Stripe, WebSocket chat, XMPP, QR scanning, localization', links: [{ label: 'Play Store', url: 'https://play.google.com/store/apps/details?id=com.oxygene' }] },
    { name: 'Good for the Swole', tech: 'Kotlin, MVVM', desc: 'Pre- and post-natal workout programs with follow-along videos. Single app developer.', caps: 'Stripe, ExoPlayer, Socket.IO', links: [{ label: 'Play Store', url: 'https://play.google.com/store/apps/details?id=com.goodfortheswole' }] },
    { name: 'Beautihub Pro', tech: 'Kotlin, MVVM', desc: 'Two apps, for customers and freelancers.', caps: 'Multi-auth, Stripe, FCM' },
    { name: 'Smart In Out', tech: 'Java, RxJava', desc: 'Leave management: apply, approve and track requests.', links: [{ label: 'Play Store', url: 'https://play.google.com/store/apps/details?id=com.smartinout' }] },
    { name: 'CareerHub · Insidetechie', tech: 'Kotlin, WebView', desc: 'Job & career app and a blogging app.', links: [
      { label: 'CareerHub App', url: 'https://play.google.com/store/apps/details?id=com.careerhub.app' },
      { label: 'Insidetechie App', url: 'https://play.google.com/store/apps/details?id=com.insidetechie.app' },
    ] },
    { name: 'P6 · Pixel Free Studio', tech: 'Java, RxJava', desc: 'Risk-management methodology app; native app with a custom Node.js API.', links: [{ label: 'Play Store', url: 'https://play.google.com/store/apps/details?id=com.p6' }] },
  ]},
]

export const caseStudies = [
  { title: 'Android → Kotlin Multiplatform migration', problem: 'A client needed its native Android product to reach desktop without duplicating business logic.', approach: 'Moved shared logic into KMP modules and rebuilt the UI with Compose Multiplatform and Compose Desktop, keeping feature parity.', tech: 'KMP, Compose Multiplatform, SQLDelight, Coroutines', result: 'Delivered a shared mobile and desktop codebase for the client’s production product.' },
  { title: 'Enterprise POS architecture', problem: 'A client’s POS, Kiosk and KDS apps needed to share workflows across different devices.', approach: 'Applied MVVM and Clean Architecture with clear layering and dependency injection.', tech: 'Kotlin, Hilt, MVVM, Room, Retrofit', result: 'A maintainable architecture used across the client’s ordering, kitchen and self-service apps.' },
  { title: 'Offline-first applications', problem: 'Restaurant clients need operations to continue when connectivity drops.', approach: 'Used local persistence with background synchronization when the network returns.', tech: 'Room, SQLDelight, Coroutines, Flow', result: 'Client apps keep working offline and sync data when connectivity returns.' },
  { title: 'Thermal printing & hardware integration', problem: 'Restaurant clients need kitchen and receipt tickets to print reliably from their apps.', approach: 'Integrated TCP/IP thermal printers and hardware payment terminals into kiosk flows.', tech: 'Kotlin, TCP/IP, Datacap, Elavon', result: 'Thermal printing and hardware payments are integrated into client KDS and Kiosk apps.' },
  { title: 'Real-time communication', problem: 'Clients need orders, chat and notifications to reach users promptly.', approach: 'Implemented event-driven updates over WebSocket and Pusher, with push notifications through FCM.', tech: 'WebSocket, Socket.IO, Pusher, FCM', result: 'Client ordering, KDS and chat apps deliver live order and status updates.' },
  { title: 'Payment gateway integration', problem: 'Client products serving different regions need suitable payment providers.', approach: 'Integrated gateways per product behind app-level payment flows.', tech: 'Stripe, Cardknox, Datacap, Monarch, ITC', result: 'Client products support online and hardware payments through their integrated payment flows.' },
]

export const pillars = [
  { title: 'Product Thinking', text: 'Turning business needs into software people can actually use.' },
  { title: 'Architecture', text: 'MVVM, Clean Architecture and shared multiplatform code designed to last.' },
  { title: 'Engineering Leadership', text: 'Defining architecture, reviewing code and mentoring Android, Flutter and KMP engineers.' },
  { title: 'Startup Building', text: 'Founding ZepGo and shaping technology for electric, inter-city mobility.' },
  { title: 'Backend Evolution', text: 'Across projects where applicable, hands-on experience developing backend services with PHP and later migrating backend/API systems toward Node.js and Express, including deployment, integration, debugging, and production management.' },
]

export const education = [
  { degree: 'Master of Computer Applications (MCA)', school: 'Marwadi Education Foundation’s Group of Institutions', meta: 'CGPA 9.37 · 2022' },
  { degree: 'Bachelor of Computer Applications (BCA)', school: 'SMT K. S. Kapashi BCA & PGDCA College', meta: '2020' },
]
export const certifications = ['Google Android Development','Kotlin Programming','Jetpack Compose','Kotlin Multiplatform','Flutter Development','Firebase for Android','Python for AI','Artificial Intelligence','Machine Learning','Big Data','Networking','Ethical Hacking','PHP & Laravel']
export const nav = [['Home','home'],['About','about'],['ZepGo','zepgo'],['Experience','experience'],['Work','work'],['Expertise','expertise'],['Contact','contact']]

// ---- SEO (single source for <title>, meta, JSON-LD, llms.txt) ----
export const seo = {
  title: 'Rahul Zala',
  description: 'Rahul Zala is an Ahmedabad-based cross-platform app developer for Android and iOS, full-stack API developer, and product manager.',
  ogDescription: 'Cross-platform Android and iOS apps with Flutter, full-stack API development, and product management. Co-Founder at Appora Technologies and founder of ZepGo.',
}
