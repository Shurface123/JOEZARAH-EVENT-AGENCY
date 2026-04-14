# 🌟 JOEZARAH EVENT AGENCY — Website Package

## 📁 Project Structure
```
joezarah/
├── index.html              ← Main HTML (all sections)
├── css/
│   └── style.css           ← Full stylesheet (Black & Yellow theme)
├── js/
│   └── main.js             ← All JS (chatbot, gallery, modals, etc.)
├── assets/
│   ├── images/             ← Drop your 42 photos here
│   │   ├── event-01.jpg    ← Photo placeholders (01 to 42)
│   │   ├── about-main.jpg  ← About section main image
│   │   └── service-*.jpg   ← Service card images
│   └── videos/             ← Drop your 31 videos here
│       ├── event-01.mp4    ← Video placeholders (01 to 31)
│       └── hero-bg.mp4     ← Hero background video
└── README.md
```

## 🖼️ Adding Your Media

### Photos (42 total)
Name your photos: `event-01.jpg` → `event-42.jpg`
Drop them in: `assets/images/`

### Videos (31 total)
Name your videos: `event-01.mp4` → `event-31.mp4`
Drop them in: `assets/videos/`

### Hero Background Video
Add a video named `hero-bg.mp4` to `assets/videos/`

### About & Service Images
- `assets/images/about-main.jpg`
- `assets/images/about-2.jpg`
- `assets/images/service-wedding.jpg`
- `assets/images/service-corporate.jpg`
- `assets/images/service-concert.jpg`
- `assets/images/service-birthday.jpg`
- `assets/images/service-funeral.jpg`
- `assets/images/service-baby.jpg`

## 🚀 Deploying
1. Upload the entire folder to your web host
2. Point your domain to index.html
3. For backend (bookings/contact), replace `fakeSubmit()` in main.js with real API calls

## 🤖 AI Chatbot (Zara)
Currently runs on a built-in knowledge base.
To connect to live AI (OpenAI/Anthropic), replace `getResponse()` in main.js with an API fetch call.

## 📞 Update Contact Info
Search for `+233 XX XXX XXXX` and `hello@joezarah.com` in index.html and replace with real details.
