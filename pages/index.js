Set Up Folder Structure for Multilingual Conten
i-want-to-hear/
│
├── pages/                      # Visible website pages
│   ├── index.js
│   ├── education/
│   │   ├── index.js
│   │   ├── articles.js
│   │   └── videos.js
│   ├── directory.js
│   ├── news.js
│   └── contact.js
│
├── content/                    # Editable content
│   ├── en/                     # English
│   │   ├── articles/
│   │   │   ├── hearing-basics.md
│   │   │   └── protection-tips.md
│   │   └── videos/
│   │       └── intro-video.md
│   ├── zh/                     # Chinese
│   │   ├── articles/
│   │   │   ├── hearing-basics.md
│   │   │   └── protection-tips.md
│   │   └── videos/
│   │       └── intro-video.md
│   └── es/                     # Optional future language
│       ├── articles/
│       └── videos/
│
├── components/                 # Reusable components
│   ├── Navbar.js
│   ├── Footer.js
│   └── VideoCard.js
│
├── public/                     # Static assets
│   ├── logo.png
│   └── favicon.ico
│
├── styles/
│   └── globals.css             # Tailwind CSS styling
│
├── next.config.js
├── package.json
├── postcss.config.js
└── tailwind.config.js
