# Introduction
Đây là website giới thiệu về SafeWeb.app. Viết bằng Next.js

# Requirements
- nodejs version >= 24.22.1
- nextjs version 16.x

# Setup
Copy the `env.example.json` file to `env.json` and change the information in it.

# Generate static website (html & sitemap)
```bash
npm run export
```

# Test local
```bash
npm run build
npx serve out -l 3001
```
