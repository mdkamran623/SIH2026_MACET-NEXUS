<div align="center">

# 🌦️ MAUSAM GANGA

### Personalized Weather Intelligence for India

**SIH 2026 • Problem Statement SIH26076**
Problem Statement Title	
Development of personalized homepage for 'Mausam' mobile application:
Organization	Ministry of Earth Sciences (MoES)

### Developed by **MACET NEXUS**

**Maulana Azad College of Engineering and Technology, Patna**

<br>

> **Weather that understands India.**

<br>

<!-- 🔶 MACET INTERNAL HACKATHON BANNER -->

<img src="assets/macet-internal-hackathon-banner.png" alt="MACET Internal Hackathon Banner" width="100%">

<br><br>

[![SIH 2026](https://img.shields.io/badge/SIH-2026-orange?style=for-the-badge)](https://www.sih.gov.in/)
[![Problem Statement](https://img.shields.io/badge/PS-SIH26076-2E5945?style=for-the-badge)](#-problem-statement)
[![Platform](https://img.shields.io/badge/Platform-PWA-blue?style=for-the-badge)](#-tech-stack)
[![Status](https://img.shields.io/badge/Status-Prototype%20Ready-success?style=for-the-badge)](#-live-demo)

<br>

### 🚀 Live Prototype

<a href="https://sih-2026-macet-nexus.vercel.app/">
  <img src="https://img.shields.io/badge/🌐%20OPEN%20LIVE%20APP-MAUSAM%20GANGA-2E5945?style=for-the-badge">
</a>

</div>

---

## 🏆 About the Project

**MAUSAM GANGA** is a personalized weather intelligence application developed by **Team MACET NEXUS** for **Smart India Hackathon 2026**, under **Problem Statement SIH26076**.

The project focuses on creating a personalized homepage experience for the **Mausam mobile application**, where weather information is not presented as a generic dashboard, but is adapted according to the user's **persona, location, language and decision-making needs**.

The application combines real-time weather information with personalized recommendations, intelligent weather insights, alerts and a user-centric interface.

> **One User • One Persona • One Personalized Weather Experience**

---

## 📌 Problem Statement

### SIH26076

**Development of personalized homepage for "Mausam" mobile application**

The objective is to develop a personalized homepage that can adapt weather information and recommendations according to different user needs.

Different users require different weather information.

For example:

* 🌾 Farmers need crop and rainfall information.
* 🏃 Fitness users need outdoor activity conditions.
* ✈️ Travellers need trip-weather information.
* 🚗 Drivers need visibility and road-related conditions.
* 👨‍👩‍👧 Families need commute and weather alerts.
* 📚 Students may benefit from study/focus-oriented weather information.

MAUSAM GANGA addresses this requirement through a **persona-driven personalized weather experience**.

---

# 💡 Our Solution

MAUSAM GANGA allows users to configure their weather experience through:

```text
                    USER
                      │
                      ▼
             ┌─────────────────┐
             │ Select Persona  │
             └────────┬────────┘
                      │
                      ▼
             ┌─────────────────┐
             │ Select Language │
             └────────┬────────┘
                      │
                      ▼
             ┌─────────────────┐
             │ Set Location    │
             │ Search / GPS    │
             └────────┬────────┘
                      │
                      ▼
             ┌─────────────────┐
             │ Weather Engine  │
             └────────┬────────┘
                      │
          ┌───────────┼───────────┐
          ▼           ▼           ▼
       Current     Forecast     Signals
       Weather     Weather      & Alerts
          │           │           │
          └───────────┼───────────┘
                      ▼
             ┌─────────────────┐
             │ Decision Engine │
             └────────┬────────┘
                      │
                      ▼
             ┌─────────────────┐
             │ Personalized   │
             │ Homepage       │
             └─────────────────┘
```

---

# ✨ Key Features

### 🎭 Persona-Based Personalization

Users can select a persona and receive weather information relevant to their needs.

| Persona         | Personalized Focus                           |
| --------------- | -------------------------------------------- |
| 🩺 Health       | AQI, UV, pollen & health-related conditions  |
| 🏃 Fitness      | Outdoor activity & running conditions        |
| 🏖️ Beach       | Waves, tides & weather                       |
| ✈️ Traveler     | Trip weather information                     |
| 👨‍👩‍👧 Family | Commute & weather alerts                     |
| 🌾 Farmer       | Crop & rainfall advisory                     |
| 📚 Student      | Study & focus conditions                     |
| 🚗 Driver       | Visibility & road conditions                 |
| 🎉 Event        | Wedding, birthday & outdoor-event conditions |
| 🌤️ General     | All-in-one weather experience                |

---

## 🌦️ Real-Time Weather

The application provides weather information including:

* 🌡️ Current temperature
* 🌡️ Feels-like temperature
* 💧 Humidity
* 💨 Wind speed
* 🧭 Wind direction
* 🔆 UV Index
* 🌧️ Precipitation
* ☁️ Cloud conditions
* 📊 Atmospheric pressure
* 👁️ Visibility
* 🌦️ Weather condition
* 📅 Daily forecast
* 🕐 Hourly forecast

---

## 📍 Smart Location

MAUSAM GANGA supports:

* 🔎 City/location search
* 🛰️ Current-location detection
* 📍 GPS-based coordinates
* 🌦️ Weather retrieval based on selected/current coordinates

The weather engine keeps the GPS coordinates separate from the display location name to avoid replacing actual weather coordinates during reverse geocoding.

---

## 🤖 AI Weather Intelligence

The application includes a dedicated **AI Weather Intelligence** section.

It provides:

* 📊 Weather pattern analysis
* ⚠️ Risk analysis
* 🧠 Personalized recommendations
* 📈 Temperature trend analysis
* 🌧️ Precipitation probability insights
* 🚨 Anomaly detection
* 🎯 Data completeness / confidence indicators
* ⚡ Predictive weather insights

The application also uses a **rule-based decision engine** to transform weather signals into understandable recommendations.

---

## 🎙️ Voice Commands

MAUSAM GANGA provides voice interaction to make weather information easier to access.

Users can interact with the application through voice-based commands where supported by the browser/device.

---

## 🌍 Multilingual Experience

The application is designed with multilingual support so users can interact with the weather experience in their preferred language.

The language selection is part of the onboarding experience.

---

# 🧠 Personalization Engine

The core concept of MAUSAM GANGA can be represented as:

```text
User Preferences
      +
Persona
      +
Location
      +
Language
      +
Weather Signals
      ↓
Personalization Engine
      ↓
Decision Engine
      ↓
Personalized Homepage
      ↓
Relevant Weather Information
      +
Actionable Recommendation
```

---

# 🏗️ Technical Architecture

```text
┌─────────────────────────────────────────────┐
│                  USER                       │
└─────────────────────┬───────────────────────┘
                      │
                      ▼
┌─────────────────────────────────────────────┐
│             MAUSAM GANGA UI                 │
│     Responsive Web / Progressive Web App    │
└─────────────────────┬───────────────────────┘
                      │
          ┌───────────┼────────────┐
          ▼           ▼            ▼
      Location     Persona      Language
       Module      Module        Module
          │           │            │
          └───────────┼────────────┘
                      ▼
┌─────────────────────────────────────────────┐
│             Weather Data Layer              │
│       Weather API + Forecast Signals        │
└─────────────────────┬───────────────────────┘
                      │
                      ▼
┌─────────────────────────────────────────────┐
│          Decision / Intelligence Layer      │
│     Rules • Risk • Trends • Recommendations │
└─────────────────────┬───────────────────────┘
                      │
                      ▼
┌─────────────────────────────────────────────┐
│          Personalized Homepage              │
│ Weather • Forecast • Alerts • Insights      │
└─────────────────────────────────────────────┘
```

---

# 🛠️ Tech Stack

### Frontend

* HTML5
* CSS3
* JavaScript (ES6+)
* Responsive UI
* Progressive Web App (PWA)

### Weather & Location

* Weather API
* Browser Geolocation API
* Geocoding / reverse-geocoding services
* Real-time coordinate-based weather retrieval

### Application Intelligence

* Rule-based decision engine
* Personalized recommendation logic
* Weather trend analysis
* Risk/anomaly analysis

### PWA

* Web App Manifest
* Service Worker
* Installable application
* Offline/cache support
* Responsive mobile-first experience

### Deployment

* Vercel
* GitHub

---

# 📱 Application Screenshots

<div align="center">

## 🎉 Welcome Page

<table>
<tr>
<td align="center" width="50%">

### 🎉 Welcome Page

<img src="assets/screenshots/welcome.jpeg" alt="MAUSAM GANGA Welcome Page" width="100%">

</td>

<td align="center" width="50%">

### 🏠 Personalized Homepage

<img src="assets/screenshots/persona-selection.jpeg" alt="MAUSAM GANGA Personalized Homepage" width="100%">

</td>
</tr>

<tr>
<td align="center" width="50%">

### 📍 Select Language

<img src="assets/screenshots/location.jpeg" alt="Language Selection" width="100%">

</td>

<td align="center" width="50%">

### 🌦️ Weather Dashboard

<img src="assets/screenshots/homepage.jpeg" alt="Weather Dashboard" width="100%">

</td>
</tr>

<tr>
<td align="center" width="50%">

### 🤖 AI Weather Intelligence

<img src="assets/screenshots/ai-dashboard.jpeg" alt="AI Weather Intelligence" width="100%">

</td>

<td align="center" width="50%">

</td>
</tr>
</table>

</div>

---

# 👥 MACET NEXUS   — Team

## 🚀 Team Members

> 📌 Add the real member names, photos and final roles when you are ready.

### 👤  01 — Team Leader

<img src="assets/team/member-01.png" alt="Team Member 01" width="150">

**Name:** MD ADIL

**Role:** Team Leader • Project Lead

**Responsibilities:**

* Project coordination
* SIH strategy
* Feature planning
* Team management
* Final integration
* Presentation & demonstration

---

### 👤 Member 02 — Frontend / UI Developer

<img src="assets/team/member-02.png" alt="Team Member 02" width="150">

**Name:** MD KAMRAN

**Role:** Frontend & UI Developer

**Responsibilities:**

* UI/UX implementation
* Responsive design
* Dashboard development
* User interaction
* PWA interface

---

### 👤 Member 03 — Backend / API Developer

<img src="assets/team/member-03.png" alt="Team Member 03" width="150">

**Name:** MOHAMMAD SUFIYAN

**Role:** API & Integration Developer

**Responsibilities:**

* Weather API integration
* Location services
* Data processing
* API error handling
* Application integration

---

### 👤 Member 04 — AI / Data Developer

<img src="assets/team/member-04.png" alt="Team Member 04" width="150">

**Name:** MD KAUSAR ANSARI

**Role:** AI / Data & Decision Engine Developer

**Responsibilities:**

* Weather intelligence
* Decision engine
* Recommendation logic
* Risk analysis
* Data interpretation

---

### 👤 Member 05 — Research / Documentation

<img src="assets/team/member-05.png" alt="Team Member 05" width="150">

**Name:** FARIYA AKBAR

**Role:** Research & Documentation

**Responsibilities:**

* Research
* Problem analysis
* Documentation
* References
* Presentation support

---

---
### 👤 Member 06 — Lead Presenter & Pitcher

<img src="assets/team/member-05.png" alt="Swarn Deep" width="150">

 **Name:** SWARN DEEP
 **Role:** Lead Presenter / Team Spokesperson
 **Responsibilities:**
  * Main Presenter (Pitcher) during Jury evaluation rounds
  * Explaining the solution, business model, and uniqueness to judges
  * Leading the Q&A session and handling jury questions effectively
 
---




## 📸 Complete Team

<img src="assets/team/team-photo.jpg" alt="MACET NEXUS Team" width="100%">

### **MACET NEXUS**

**Building technology for smarter weather decisions.**

---

# 🏫 MACET INTERNAL HACKATHON

<div align="center">

<img src="assets/macet-internal-hackathon-banner.png" alt="MACET Internal Hackathon" width="100%">

### 🏆 MACET INTERNAL HACKATHON 2026

**Team MACET NEXUS**

**SIH Problem Statement: SIH26076**

</div>

---

# 📊 Impact & Benefits

MAUSAM GANGA aims to make weather information:

### 🎯 More Relevant

Users see information according to their individual needs instead of receiving the same generic weather dashboard.

### 🧠 More Actionable

Weather information is transformed into understandable insights and recommendations.

### 🌾 More Useful for Different Communities

The persona system allows the application to support farmers, travellers, students, drivers, fitness users, families and event planners.

### 📱 More Accessible

The responsive PWA approach makes the application usable across desktop and mobile devices.

### 🌍 More Inclusive

Multilingual interaction helps make weather information accessible to a broader range of users.

---

# 🔮 Future Scope

Possible future improvements include:

* 📡 Integration with official meteorological data sources
* 🚨 Advanced severe-weather alerts
* 🌧️ Hyperlocal precipitation intelligence
* 🛰️ Satellite/weather-radar integration
* 🌾 Advanced agricultural advisory
* 🗺️ Weather maps
* 📊 Historical weather analytics
* 🔔 Push notifications
* 🧠 More advanced predictive intelligence
* 📱 Native Android/iOS application
* 🌐 Expanded regional language support
* 🔗 Integration with additional public weather datasets

---

# 🚀 Live Demo

<div align="center">

### 🌦️ Try MAUSAM GANGA

**Live Prototype:**

https://muskan-7-august.netlify.app/

</div>

---

# 💻 Run Locally

### 1. Clone the repository

```bash
git clone https://github.com/mdkamran623/SIH2026_MACET-NEXUS.git
```

### 2. Open the project

```bash
cd SIH2026_MACET-NEXUS
```

### 3. Run the application

Because this is a web/PWA project, run it using a local development server.

For example, with VS Code:

```text
Install Live Server
        ↓
Open index.html
        ↓
Right Click
        ↓
Open with Live Server
```

> For browser geolocation and PWA functionality, running through a local server is recommended instead of opening the HTML file directly.

---

# 📂 Suggested Project Structure

```text
SIH2026_MACET-NEXUS/
│
├── index.html
├── app.js
├── styles.css
├── translations.js
├── manifest.json
├── sw.js
│
├── assets/
│   ├── app-logo.png
│   ├── macet-internal-hackathon-banner.png
│   │
│   ├── screenshots/
│   │   ├── homepage.png
│   │   ├── persona-selection.png
│   │   ├── location.png
│   │   ├── weather-dashboard.png
│   │   └── ai-dashboard.png
│   │
│   └── team/
│       ├── member-01.png
│       ├── member-02.png
│       ├── member-03.png
│       ├── member-04.png
│       ├── member-05.png
│       └── team-photo.jpg
│
└── README.md
```

---

# 🔐 Configuration & API

The application uses external weather/location services for retrieving weather and location-related information.

Before publishing a production version:

* Keep API credentials out of source control when required.
* Use environment variables for secret keys.
* Do not commit private API credentials.
* Check API usage limits and terms.
* Use appropriate error and fallback handling.

---

# 📚 References

* **Smart India Hackathon 2026**
* **India Meteorological Department (IMD)**
* **Ministry of Earth Sciences (MoES)**
* Weather API documentation
* Browser Geolocation API documentation
* Progressive Web App documentation

---

# 🎯 SIH 2026 Project Information

| Parameter            | Details                                            |
| -------------------- | -------------------------------------------------- |
| 🏆 Hackathon         | Smart India Hackathon 2026                         |
| 🆔 Problem Statement | SIH26076                                           |
| 📌 Category          | Software                                           |
| 🌦️ Project          | MAUSAM GANGA                                        |
| 👥 Team              | MACET NEXUS                                        |
| 🏫 Institution       | Maulana Azad College of Engineering and Technology |
| 📍 Location          | Patna, Bihar, India                                |
| 📱 Platform          | Progressive Web App                                |
| 🚀 Prototype         | Ready                                              |
| 🌐 Deployment        | Github, Vercel                                            |

---

# ❤️ Built With Passion

<div align="center">

### 🌦️ MAUSAM GANGA

**Understand • Personalize • Decide**

<br>

### 👨‍💻 Built by **MACET NEXUS **

**For Smart India Hackathon 2026**

<br>

> *Making weather information more personal, relevant and actionable.*

<br>

⭐ **If you find this project interesting, consider giving the repository a star!**

</div>

---

<div align="center">

### 🏆 SIH 2026 • MACET NEXUS  • 

**© 2026 MACET NEXUS **

</div>
