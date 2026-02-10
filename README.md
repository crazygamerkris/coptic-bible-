
# Coptic Bible Study Companion

A modern, focused, and feature-rich web application designed for the Coptic Orthodox community. This tool provides an integrated experience for Bible study, liturgical calendar tracking, and daily spiritual nourishment.

## ✨ Features

- **Dual-Language Bible Reader**: Access the Holy Scriptures in English and Arabic (Smith-Van Dyck translation).
- **Liturgical Integration**: Built-in Coptic Synaxarium with daily readings about the lives of the saints and Church feasts.
- **Smart Progress Tracking**: Automatically tracks your reading progress per book and per chapter.
- **Personalization**: Bookmark your favorite verses and highlight key passages.
- **Themed Experience**: Choose between Light, Dark, and a special "Black & Gold" theme designed for evening meditation.
- **Cloud Sync**: Optional Firebase integration to keep your bookmarks and progress synced across devices.

## 🚀 Getting Started

### 1. Firebase Setup (Mandatory for Login/Sync)
To enable the account creation and cloud sync features, you must provide your own Firebase configuration:

1.  Create a project at the [Firebase Console](https://console.firebase.google.com/).
2.  Enable **Authentication** and activate the **Email/Password** provider.
3.  Create a **Firestore Database** in test mode or with the provided `firestore.rules`.
4.  Register a **Web App** in the Project Settings.
5.  Open `lib/firebase.ts` and paste your `apiKey`, `authDomain`, `projectId`, etc.

### 2. Deployment
This app can be deployed to any static host like Vercel, Netlify, or GitHub Pages.

## 🛠️ Built With
- **React 19** - UI Framework
- **Tailwind CSS** - Styling
- **Firebase** - Authentication & Firestore
- **Bible APIs** - Dynamic verse fetching (bolls.life & bible-api.com)

## ⛪ About
This project is dedicated to the Coptic Orthodox Church, aiming to make spiritual resources more accessible in a digital-first world.
