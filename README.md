![Version](https://img.shields.io/badge/version-1.0-blue.svg?cacheSeconds=2592000)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![runs with expo](https://img.shields.io/badge/Runs%20with%20Expo-000.svg?style=flat-square&logo=EXPO&labelColor=f3f3f3&logoColor=000)](https://expo.io/)
[![image](https://img.shields.io/badge/Twitter-1DA1F2?style=for-the-badge&logo=twitter&logoColor=white)](https://twitter.com/simcoder_here)
[![image](https://img.shields.io/badge/Instagram-E4405F?style=for-the-badge&logo=instagram&logoColor=white)](https://www.instagram.com/simcoder_here/)
[![image](https://img.shields.io/badge/YouTube-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://www.youtube.com/channel/UCQ5xY26cw5Noh6poIE-VBog)
[!["Buy Me A Coffee"](https://www.buymeacoffee.com/assets/img/custom_images/orange_img.png)](https://www.buymeacoffee.com/simcoder)

<!-- PROJECT LOGO -->
<br />
<p align="center">
  <a href="https://github.com/SimCoderYoutube/InstagramClone">
    <img src="images/simcoder.png" alt="Logo" width="120" height="120">
  </a>

  <h3 align="center">Instagram Clone</h3>

  <p align="center">
    A Instagram clone app made with React Native and firebase
    <br />
    <a href="https://github.com/SimCoderYoutube/InstagramClone/wiki"><strong>Explore the docs »</strong></a>
    <br />
    <br />
    <a href="https://github.com/SimCoderYoutube/InstagramClone/issues">Report Bug</a>
    ·
    <a href="https://github.com/SimCoderYoutube/InstagramClone/issues">Request Feature</a>
  </p>
</p>

<!-- TABLE OF CONTENTS -->
<details open="open">
  <summary><h2 style="display: inline-block">Table of Contents</h2></summary>
  <ol>
    <li>
      <a href="#about-the-project">About The Project</a>
      <ul>
        <li><a href="#built-with">Built With</a></li>
      </ul>
    </li>
    <li>
      <a href="#architecture">Architecture</a>
      <ul>
        <li><a href="#system-architecture">System Architecture</a></li>
        <li><a href="#major-components">Major Components</a></li>
        <li><a href="#data-flow">Data Flow</a></li>
        <li><a href="#security">Security</a></li>
      </ul>
    </li>
    <li>
      <a href="#getting-started">Getting Started</a>
      <ul>
        <li><a href="#prerequisites">Prerequisites</a></li>
        <li><a href="#installation">Installation</a></li>
      </ul>
    </li>
    <li><a href="#roadmap">Roadmap</a></li>
    <li><a href="#contributing">Contributing</a></li>
    <li><a href="#support">Support</a></li>
    <li><a href="#license">License</a></li>
    <li><a href="#contact">Contact</a></li>
  </ol>
</details>

<!-- ABOUT THE PROJECT -->

## ℹ️ About The Project

![alt text](images/mockup.png "Title")

This repo contains the project made in my youtube chanel called simcoder. This project is a clone of the Instagram android app.

It is made using React Native with Expo using firebase services (authentication, firestore and storage).
The admin panel is made with ReactJS.
The backend is all NodeJS

In the [master](https://github.com/SimCoderYoutube/InstagramClone/tree/master) branch you have the redesign project which I was previously selling in my website, however you still have access to the youtube series repo in the [youtube_series](https://github.com/SimCoderYoutube/InstagramClone/tree/youtube_series)

You can follow the youtube series in the following [link](https://www.youtube.com/watch?v=xE8UEX7vXVQ&list=PLxabZQCAe5fgatwOQny9wKJVs4YD6xkf1)

<!-- ARCHITECTURE -->

## 🏗️ Architecture

### System Architecture

The application follows a three-tier architecture with a mobile frontend, cloud backend, and admin panel:

```text
┌─────────────────────────────────────────────────────────────┐
│                    Mobile App (React Native)                │
│  - Redux state management                                   │
│  - Firebase SDK for auth, Firestore, Storage                │
│  - Expo for cross-platform deployment                       │
└────────────────────┬────────────────────────────────────────┘
                     │
                     │ REST API / Firestore
                     │
┌────────────────────▼────────────────────────────────────────┐
│                   Firebase Backend                          │
│  ┌──────────────────────────────────────────────────────┐  │
│  │ Firestore Database                                   │  │
│  │ - users, posts, chats, following, comments, likes   │  │
│  └──────────────────────────────────────────────────────┘  │
│  ┌──────────────────────────────────────────────────────┐  │
│  │ Cloud Storage                                        │  │
│  │ - Post images and videos                            │  │
│  └──────────────────────────────────────────────────────┘  │
│  ┌──────────────────────────────────────────────────────┐  │
│  │ Cloud Functions (Node.js)                           │  │
│  │ - Like/unlike counters                              │  │
│  │ - Follow/unfollow counters                          │  │
│  │ - Comment counters                                  │  │
│  └──────────────────────────────────────────────────────┘  │
│  ┌──────────────────────────────────────────────────────┐  │
│  │ Authentication                                       │  │
│  │ - Email/password sign-in and registration           │  │
│  └──────────────────────────────────────────────────────┘  │
└────────────────────┬────────────────────────────────────────┘
                     │
        ┌────────────┴────────────┐
        │                         │
┌───────▼──────────┐    ┌────────▼──────────┐
│  Admin Panel     │    │ External Services │
│  (React)         │    │ - Expo Push       │
│  - User mgmt     │    │   Notifications   │
│  - Post mgmt     │    │ - FFprobe (video) │
│  - Support       │    │   processing      │
└──────────────────┘    └───────────────────┘
```

### Major Components

#### 📱 Mobile App (`frontend/`)
Handles all user-facing features:
- **Authentication screens**: Login, registration, and demographic survey
- **Main tabs**: Feed, Search, Camera, Chat, Profile
- **Post management**: Create, view, like, comment on posts
- **User interactions**: Follow/unfollow, view profiles
- **Messaging**: Real-time chat interface
- **Redux store**: Centralized state for user data, posts, chats, and following list

**New User Onboarding Flow:**
1. User registers with email, password, name, and username
2. User is prompted to complete a demographic survey (age, gender, location, occupation, interests)
3. Survey data is stored in Firestore under the user's document
4. User can skip the survey and complete it later
5. After survey completion (or skip), user gains access to the main app

#### ☁️ Firebase Backend
Provides all data persistence and business logic:
- **Firestore**: NoSQL database with collections for users, posts, chats, following relationships
- **Cloud Storage**: Stores media files (images and videos)
- **Cloud Functions**: Triggered by Firestore events to maintain counters (likes, comments, followers)
- **Authentication**: Manages user sign-up and sign-in

#### 🛠️ Admin Panel (`admin/`)
Provides administrative capabilities:
- **User management**: View all users, ban/unban users
- **Post management**: View and delete posts
- **Support tickets**: Handle user support requests
- **Dashboard**: Overview of platform activity

### Data Flow

The components interact through the following flow:

1. **User actions** in the mobile app trigger Redux actions
2. **Redux actions** call Firebase SDK methods (Firestore queries, Storage uploads, Auth methods)
3. **Firebase** persists data and triggers Cloud Functions for counter updates
4. **Real-time listeners** in Redux actions update the app state when data changes
5. **Admin panel** connects directly to Firestore to manage users and content

#### Example: Creating a Post
1. User captures photo/video in Camera screen
2. User adds caption with @mentions in Save screen
3. Media is uploaded to Firebase Storage
4. Post metadata is saved to Firestore
5. Mentioned users receive push notifications via Expo
6. Post appears in followers' feeds via real-time listeners

#### Example: Liking a Post
1. User taps like button in Feed
2. Like document is created in Firestore
3. Cloud Function increments post's `likesCount`
4. Post creator receives push notification
5. UI updates in real-time via Redux listeners

### Security

- **Firestore rules** (`firestore_rules.txt`): Control read/write access based on user authentication and admin status
- **Storage rules** (`storage_rules.txt`): Restrict file uploads to authenticated users
- **Cloud Functions**: Validate all inputs before updating counters to prevent abuse

## 🆕 Getting Started

- ### **Prerequisites**

  - [React Native](https://reactnative.dev/)
  - [Expo](https://expo.dev/)
  - [Firebase](https://firebase.google.com/)

<!-- GETTING STARTED -->

- ### **Installation**

  In order to deploy the project you'll need to follow the [wiki page](https://github.com/SimCoderYoutube/InstagramClone/wiki/Setup-your-project) dedicated to this effect.

## 🚧 Roadmap

See the [open issues](https://github.com/SimCoderYoutube/InstagramClone/issues) for a list of proposed features (and known issues).

<!-- CONTRIBUTING -->

## ➕ Contributing

Contributions are what make the open source community such an amazing place to be learn, inspire, and create. Any contributions you make are **greatly appreciated**. Please check the [Wiki](https://github.com/SimCoderYoutube/InstagramClone/wiki/How-to-Contribute)

## 🌟 Show your support

Give a ⭐️ if this project helped you!

And don't forget to subscribe to the [youtube chanel](https://www.youtube.com/c/SimpleCoder?sub_confirmation=1)

## 📝 License

Copyright © 2021 [SimCoder](https://github.com/simcoderYoutube).

This project is [Apache License 2.0](https://github.com/SimCoderYoutube/InstagramClone/blob/master/LICENSE) licensed. Some of the dependencies are licensed differently.

<!-- CONTACT -->

## 👤 Contact

**SimCoder**

- Website: www.simcoder.com
- Twitter: [@simcoder_here](https://twitter.com/simcoder_here)
- Github: [@simcoderYoutube](https://github.com/simcoderYoutube)
- Youtube: [SimCoder](https://www.youtube.com/channel/UCQ5xY26cw5Noh6poIE-VBog)
