# Note Pad

A clean and feature-rich note-taking app built with **React Native** and **Expo**, supporting Android, iOS, and Web.

---

## ✨ Features

### 📋 Notes
- **Create, edit & delete** notes with a smooth editing experience
- **Search** notes in real time from the home screen
- **List / Grid view** toggle to display notes in your preferred layout
- **Favourite** notes — mark any note with a star and access it quickly from the sidebar
- **Undo / Redo** support while editing a note
- Notes are sorted by **last updated** date automatically

### 🗂️ Categories
- Assign a **category** to any note via a modal picker in the editor
- **Create new categories** directly from the sidebar drawer
- **Edit categories** — reorder or remove categories from a dedicated screen
- Notes without a category are grouped under **"No Category"**
- Category note counts are shown in real time in the sidebar

### 🗃️ Sidebar Drawer Navigation
- Access **All Notes**, **Favourites**, and **Categories** from a left-side drawer
- Live note counts displayed next to each section and category
- Quick access to **Settings** from the bottom of the drawer

### ⚙️ Settings
- **Language switcher** — switch between **English** and **Bangla (বাংলা)** on the fly

### 🌍 Internationalisation (i18n)
- Full UI translation support via **i18next** and **react-i18next**
- Language preference is reflected instantly across the entire app

### 💾 Data Persistence
- All notes and categories are **persisted locally** using **redux-persist** + **AsyncStorage**, so your data survives app restarts

### 🎨 UI & UX
- Light & dark mode support (`userInterfaceStyle: automatic`)
- Haptic feedback on interactive elements
- Keyboard-aware layouts (`KeyboardAvoidingView`) in the note editor
- Safe-area aware layouts on all screens

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| Expo SDK 54 | App framework & tooling |
| React Native 0.81 | Cross-platform UI |
| Expo Router | File-based navigation |
| React Navigation Drawer | Sidebar drawer navigation |
| Redux Toolkit | Global state management |
| redux-persist + AsyncStorage | Local data persistence |
| i18next / react-i18next | Internationalisation |
| TypeScript | Type safety |
| React Native Reanimated | Animations |

---

## 📁 Project Structure

```
note-pad-app/
├── app/
│   ├── (tabs)/
│   │   ├── _layout.tsx       # Drawer layout & sidebar content
│   │   └── index.tsx         # Home screen (notes list)
│   ├── edit-note.tsx         # Create / edit a note
│   ├── edit-categories.tsx   # Manage categories
│   └── settings.tsx          # App settings (language)
├── i18n/                     # Translation setup & resources
├── redux/                    # Store, slices & hooks
├── types/                    # Shared TypeScript types
├── components/               # Reusable UI components
├── constants/                # Theme & design tokens
├── hooks/                    # Custom React hooks
└── assets/                   # Images & fonts
```

---

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone git@github.com:sakib-333/note-pad-app.git
cd note-pad-app
```

> **Note:** SSH cloning requires a GitHub account with an SSH key configured. Alternatively, clone via HTTPS:
> ```bash
> git clone https://github.com/sakib-333/note-pad-app.git
> cd note-pad-app
> ```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the development server

```bash
npx expo start
```

From there you can open the app on:

- **Android** — press `a` or use an Android emulator / physical device
- **iOS** — press `i` or use an iOS simulator (macOS only)
- **Web** — press `w`
- **Expo Go** — scan the QR code with the [Expo Go](https://expo.dev/go) app

---

## 📜 Available Scripts

| Script | Description |
|---|---|
| `npm start` | Start the Expo dev server |
| `npm run android` | Open on Android |
| `npm run ios` | Open on iOS |
| `npm run web` | Open in browser |
| `npm run lint` | Run ESLint |
| `npm run reset-project` | Reset to a blank project |
