# 📍 City Pulse – Local Events Explorer

A **React Native (Expo + TypeScript)** mobile app to search and explore local events using the **Ticketmaster Discovery API**, with **Firebase Authentication**, Favorites, and **Multilingual (English/Arabic)** support.

---

## 🚀 Features

- **App Flow:** Splash → Login → Home → Event Details → Profile  
- **Search:** Find events by keyword and city  
- **Event Details:** Images, description, seat map, and map preview  
- **Favorites:** Mark events as favorite and view them later  
- **Themes:** Light/Dark mode support  
- **Languages:** English / Arabic toggle with RTL layout for Arabic  
- **Authentication:** Firebase Email/Password  
- **Reusable UI Components:** Button, Text, Modal Popup  
- **Local Persistence:** AsyncStorage  
- **Code Structure:** Modular code with contexts, hooks, and reusable components  
- **Optional Bonus:** Biometric login

---

## 🛠 Tech Stack

- **React Native (Expo + TypeScript)**  
- **Firebase:** Auth, Firestore  
- **Ticketmaster API**  
- **AsyncStorage**  
- **i18n:** react-i18next  
- **React Navigation**  
- **React Native Maps

---

## 📦 Installation

### 1. Clone the repository

```bash
git clone https://github.com/yourusername/city-pulse.git
cd city-pulse 
```

### Configure Environment Variables

Create a .env file in the project root:

  ```bash
  # Ticketmaster API
  TICKETMASTER_API_KEY=your_ticketmaster_api_key
  TICKETMASTER_COUNTRY_CODE=US
  TICKETMASTER_SIZE=20
  TICKETMASTER_BASE_URL=https://app.ticketmaster.com/discovery/v2/

  # Firebase Config
  FIREBASE_API_KEY=your_firebase_api_key
  FIREBASE_AUTH_DOMAIN=your_firebase_auth_domain
  FIREBASE_PROJECT_ID=your_firebase_project_id
  FIREBASE_STORAGE_BUCKET=your_firebase_storage_bucket
  FIREBASE_MESSAGING_SENDER_ID=your_firebase_messaging_sender_id
  FIREBASE_APP_ID=your_firebase_app_id
  FIREBASE_MEASUREMENT_ID=your_firebase_measurement_id
  ```

### Get started

1. Install dependencies

   ```bash
   npm install
   ```

2. Start the app

   ```bash
   npx expo start
   ```

### 📖 App Flow

1. Authentication: Login & Sign Up with Firebase. Session persists until manual logout.

2. Home Screen: Fetches events via Ticketmaster API. Search by keyword and city (exact city name required).

3. Event Details Screen: Event info, multiple images, seat map, and location preview.

4. Profile Screen: Shows user info, logout option, and biometric login toggle.

5. Favorites: Mark/unmark events as favorite and view them later.

## 📸 Screenshots

You can view all screenshots of the app [here](https://github.com/RamanathanSomasundaram/city-pulse/tree/main/screenshots).

## 📸 Demo

Demo App Video [here](https://github.com/RamanathanSomasundaram/city-pulse/tree/main/demo).

### ⚠️ Known Issues

- During signup/login, if you face Firebase token issues, clear app data or reinstall the app.

- Expo migration was chosen due to Hermes + Firebase compatibility issues in a bare React Native setup.

### 📄 License

This project is licensed under the MIT License.
