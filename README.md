# IU-BME Website — Setup Guide & Info Checklist

## 🚀 Render.com Deploy (Step-by-Step)

### Step 1: GitHub এ আপলোড করুন
```bash
git init
git add .
git commit -m "IU BME Website v1"
git remote add origin https://github.com/YOUR_USERNAME/iu-bme.git
git push -u origin main
```

### Step 2: Render.com এ Deploy করুন
1. [render.com](https://render.com) → Sign up (GitHub দিয়ে)
2. **New** → **Web Service**
3. GitHub repo সিলেক্ট করুন
4. Settings:
   - **Name:** `iu-bme`
   - **Build Command:** `npm install`
   - **Start Command:** `node server/index.js`
   - **Plan:** Free
5. **Environment Variables** যোগ করুন:
   - `SESSION_SECRET` → যেকোনো লম্বা random string
   - `PORT` → `3000`
6. **Deploy** চাপুন

### Step 3: Domain পেলে sitemap.xml আপডেট করুন
`public/sitemap.xml` ও `public/robots.txt` এবং `public/index.html` এ **`YOUR_DOMAIN_HERE`** বদলে দিন।

---

## 🔍 Google Search Console সেটআপ

1. [search.google.com/search-console](https://search.google.com/search-console) → সাইট যোগ করুন
2. Verification: HTML tag → `<meta name="google-site-verification" content="..."/>` → `public/index.html` এ যোগ করুন
3. Sitemap submit: `https://yourdomain.com/sitemap.xml`

---

## 🔐 Default Login Credentials

| Username | Password | Role |
|----------|----------|------|
| `chairman` | `chairman@BME2024` | Super Admin |
| `admin` | `admin@BME2024` | Admin |
| `editor` | `editor@IU2024` | Editor |

⚠️ **প্রথম লগইনের পরেই পাসওয়ার্ড পরিবর্তন করুন!**

---

## 📋 আপনার কাছে যা যা তথ্য দরকার

নিচের প্রতিটি তথ্য দিন — আমি সরাসরি website এ বসিয়ে দেব:

### ১. বিভাগের মূল তথ্য
- [ ] বিভাগের ফোন নম্বর
- [ ] বিভাগের অফিসিয়াল ইমেইল
- [ ] রুম নম্বর / সঠিক ঠিকানা
- [ ] বিশ্ববিদ্যালয়ের ওয়েবসাইট লিংক
- [ ] ফেসবুক পেজ লিংক
- [ ] YouTube চ্যানেল লিংক (যদি থাকে)

### ২. লোগো ও ছবি
- [ ] বিশ্ববিদ্যালয়ের লোগো (PNG/SVG)
- [ ] বিভাগের লোগো (PNG/SVG, যদি আলাদা থাকে)
- [ ] বিভাগের ভবনের ছবি (hero/about section এর জন্য)

### ৩. শিক্ষকদের সম্পূর্ণ তালিকা (প্রতিজনের জন্য):
- [ ] পূর্ণ নাম (English)
- [ ] পূর্ণ নাম (বাংলা)
- [ ] পদবি (Chairman / Professor / Associate Professor / Assistant Professor / Lecturer)
- [ ] বিশেষজ্ঞতার বিষয়
- [ ] ইমেইল ঠিকানা
- [ ] ফোন নম্বর (ঐচ্ছিক)
- [ ] সংক্ষিপ্ত জীবনী (Bio)
- [ ] প্রকাশনা সংখ্যা
- [ ] গবেষণা প্রজেক্ট সংখ্যা
- [ ] Google Scholar প্রোফাইল লিংক
- [ ] ResearchGate প্রোফাইল লিংক
- [ ] CV ডাউনলোড লিংক (Google Drive)
- [ ] প্রোফাইল ছবি

### ৪. প্রতিটি ব্যাচের তথ্য (2017-18 থেকে 2024-25)
- [ ] প্রতিটি ব্যাচের শিক্ষার্থী সংখ্যা
- [ ] বর্তমান অবস্থা (কোন বর্ষে আছে)

### ৫. মোট পরিসংখ্যান
- [ ] মোট শিক্ষার্থী সংখ্যা (সব ব্যাচ মিলিয়ে)
- [ ] মোট শিক্ষক সংখ্যা
- [ ] আন্তর্জাতিক সহযোগিতার সংখ্যা (যদি থাকে)
- [ ] আন্তর্জাতিক শিক্ষার্থী সংখ্যা (যদি থাকে)

### ৬. উল্লেখযোগ্য অ্যালামনাই
প্রতিজনের জন্য:
- [ ] নাম
- [ ] ব্যাচ (কোন সেশনের)
- [ ] বর্তমান পদবি ও প্রতিষ্ঠান
- [ ] LinkedIn প্রোফাইল (ঐচ্ছিক)
- [ ] ছবি (ঐচ্ছিক)

### ৭. আন্তর্জাতিক সহযোগিতা (যদি থাকে)
- [ ] বিশ্ববিদ্যালয়ের নাম
- [ ] দেশ
- [ ] গবেষণার বিষয়
- [ ] চুক্তির ধরন (MOU / Active)

### ৮. গবেষণা প্রকল্প (চলমান)
- [ ] প্রজেক্টের নাম
- [ ] অর্থায়নকারী সংস্থা
- [ ] প্রধান গবেষক

### ৯. ল্যাবরেটরি
প্রতিটি ল্যাবের জন্য:
- [ ] সঠিক নাম
- [ ] ধারণক্ষমতা
- [ ] প্রধান যন্ত্রপাতির তালিকা
- [ ] ছবি

### ১০. Admin ইউজার তালিকা
কে কে Admin Panel use করবেন:
- [ ] নাম, ইউজারনেম, ইমেইল, রোল (প্রতিজনের জন্য)

### ১১. সাইটের Domain
- [ ] Render deploy করার পর domain নাম
  (যেমন: `iu-bme.onrender.com` অথবা custom domain যেমন `bme.iu.ac.bd`)

---

## 📁 ফাইল কাঠামো

```
iu-bme/
├── server/
│   └── index.js          ← Express সার্ভার
├── public/
│   ├── index.html         ← মূল ওয়েবসাইট (সবার জন্য)
│   ├── sitemap.xml        ← Google SEO
│   ├── robots.txt         ← Google crawler
│   ├── uploads/           ← আপলোড করা ছবিগুলো
│   └── admin/
│       ├── login.html     ← লগইন পেজ
│       └── panel.html     ← Admin Panel
├── data/
│   ├── content.yml        ← সমস্ত কন্টেন্ট (সিলেবাস থেকে পূরণ করা)
│   └── users.yml          ← Login ইউজার তালিকা
└── package.json
```

---

## 🌐 SEO চেকলিস্ট (Deploy পরে করুন)

- [ ] Google Search Console এ সাইট verify করুন
- [ ] `sitemap.xml` submit করুন
- [ ] `robots.txt` সঠিক domain দিয়ে update করুন
- [ ] Open Graph image (`og-image.jpg`) `/public/uploads/` এ আপলোড করুন (1200×630 px)
- [ ] Google Analytics যোগ করুন (ঐচ্ছিক)
