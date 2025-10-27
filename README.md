# 💱 React Native Currency Converter

A React Native app that converts currencies, maintains a conversion history, and allows users to manage (add/remove) currencies using a local database.

---

## 📋 Features

- 🌍 Convert amount from a base currency to multiple target currencies
- 🧾 View past conversions in **History tab**
- ♻️ Prefill conversion details by tapping any past record
- ➕➖ Add or remove currencies dynamically
- 🧹 Clear conversion history
- 🎨 Beautiful UI with icons on all buttons

---

## 🧠 Assumptions

- Currency API Integration (Source: https://api.currencyfreaks.com/)
- Local database (`AsyncStorage`) used for persistence
- App targets Android devices primarily

---

## ⚙️ Libraries, Tools & Frameworks

| Category       | Library / Tool                                                                                      | Purpose                          |
| -------------- | --------------------------------------------------------------------------------------------------- | -------------------------------- |
| Framework      | **React Native**                                                                                    | Cross-platform app development   |
| Navigation     | **@react-navigation/native**, **@react-navigation/bottom-tabs**, **@react-navigation/native-stack** | Screen navigation                |
| Local Database | **@react-native-async-storage/async-storage**                                                       | Store conversions and currencies |
| Icons          | **react-native-vector-icons (MaterialIcons)**                                                       | Button icons                     |
| Language       | **TypeScript**                                                                                      | Type safety                      |
| Testing        | **Jest**, **React Native Testing Library**                                                          | Basic unit/UI testing            |
| Build Tool     | **Gradle (8.5)**                                                                                    | Android build process            |
| Emulator       | **Android Studio AVD**                                                                              | Local testing environment        |

---

## 📱 React Native Components Used

`View`, `Text`, `TextInput`, `FlatList`, `TouchableOpacity`, `Button`, `Alert`, `Icon`

---

## 🧰 Prerequisites

- Node.js ≥ 18
- npm ≥ 9
- Android Studio (SDK 34+)
- Java 17
- Android Emulator or Device (USB debugging enabled)

---

## ⚙️ Setup Instructions

### 1️⃣ Copy and Unzip the Project

```bash
cd CurrencyConverter
```

### 2️⃣ Install Dependencies

```bash
npm install
```

### 3️⃣ Configure Android SDK

Edit `android/local.properties`:

```
sdk.dir=C:\\Users\\<username>\\AppData\\Local\\Android\\Sdk
```

### 4️⃣ Link Vector Icons

```bash
npx react-native link react-native-vector-icons
```

### 5️⃣ Start Metro Bundler

```bash
npx react-native start
```

### 6️⃣ Run the App

```bash
npx react-native run-android
```

---

## 🚀 Deployment

### Debug APK

```bash
cd android
./gradlew assembleDebug
```

Generated at:

```
android/app/build/outputs/apk/debug/app-debug.apk
```

### Release APK

```bash
cd android
./gradlew assembleRelease
```

Configure signing in `android/app/build.gradle` for production.

---

**Developed with ❤️ using React Native**

```

```
