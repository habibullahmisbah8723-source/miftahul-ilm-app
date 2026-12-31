# মিফতাহুল ইলম: Gemini সংস্করণ

## ফাইল
- নতুন: `api/ai.js` (ব্যাকএন্ড), `package.json`, `.env.example`, `.gitignore`
- পরিবর্তিত: `public/index.html` (মূল পেজের কপি; শুধু AI সংযোগ বদলানো। AI নির্দেশনাগুলো হুবহু আছে)
- যুক্ত প্যাকেজ: `@google/genai`। বাদ: কিছু নেই (আগে কোনো প্যাকেজ ছিল না)

## Key কোথায় বসাবেন
- কম্পিউটারে: `.env.example` কপি করে `.env` নাম দিন, তারপর আসল মান বসান।
- হোস্টিংয়ে: Vercel → Project → Settings → Environment Variables-এ `GEMINI_API_KEY` ও `APP_PASSWORD` দিন, তারপর Redeploy।
- Key কখনো GitHub-এ বা `index.html`-এ লিখবেন না।

## চালানো
1. সব ফাইল GitHub-এ একটি Private repository-তে রাখুন (ফোল্ডারের নাম ঠিক রাখুন)।
2. vercel.com → Add New → Project → repository বেছে নিন → Environment Variables দিন → Deploy।
3. কম্পিউটারে চালাতে: `npm install` তারপর `npx vercel dev`।

## কাজ করছে কি না
AI সহকারীতে একটি প্রশ্ন করুন, পাসওয়ার্ড দিন। উত্তর এলে সংযোগ ঠিক আছে। না এলে বার্তাটি পড়ুন, আর Vercel-এর Logs দেখুন।

## অনলাইন সিঙ্ক (Supabase)
1. supabase.com-এ প্রজেক্ট খুলুন → SQL Editor-এ `supabase.sql`-এর লেখা চালান।
2. Project URL ও anon/publishable key `public/config.js`-এ বসান। secret/service_role key কখনো বসাবেন না।
3. অ্যাপ খুলে "নতুন অ্যাকাউন্ট" করুন। নিজের অ্যাকাউন্ট হয়ে গেলে Authentication settings থেকে নতুন সাইন-আপ বন্ধ করুন।

## ফোনে অ্যাপ হিসেবে বসানো
Chrome-এ সাইটটি খুলুন → ⋮ → Install app (বা Add to Home screen)। একবার অনলাইনে খোলার পর ইন্টারনেট ছাড়াও খুলবে। AI ও সিঙ্কে ইন্টারনেট লাগবে।

## তথ্য সরানো
পুরোনো পেজে "ব্যাকআপ কপি করুন" → নতুন অ্যাপে পেস্ট করে "ফিরিয়ে আনুন"।

## এখনো নেই
Google Drive খোঁজা (Drive-এর লিংক হাতে যোগ করা যায়)।
