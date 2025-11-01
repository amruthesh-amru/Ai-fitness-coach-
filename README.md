# 🏋️ AI Fitness Coach App

An AI-powered fitness assistant built with React that generates personalized workout and diet plans using Google Gemini AI, with voice features and image support from Unsplash.

## ✨ Features

### 📝 Personalized User Input

- Name, Age, Gender, Height & Weight
- Fitness Goal (Weight Loss, Muscle Gain, General Fitness, etc.)
- Current Fitness Level (Beginner / Intermediate / Advanced)
- Workout Location (Home / Gym / Outdoor)
- Dietary Preferences (Vegetarian / Non-Vegetarian / Vegan / Keto)
- Optional: Medical history, stress level

### 🧠 AI-Powered Plan Generation

Powered by **Google Gemini AI**:

- 🏋️ **Workout Plan** — Daily exercise routines with sets, reps, rest times, and form tips
- 🥗 **Diet Plan** — Complete meal breakdown with calories and macros
- 💬 **AI Tips & Motivation** — Lifestyle tips, posture advice, and personalized motivation

### 🔊 Voice Features

- Text-to-Speech using browser's built-in voice
- Listen to workout or diet plans
- Play/Stop controls

### 🖼️ Image Support

Powered by **Unsplash**:

- Relevant exercise demonstration photos
- High-quality meal photos
- Click any exercise or meal to see images

### 🎨 Additional Features

- 📄 **Export to PDF** — Download your complete fitness plan
- 🌗 **Dark/Light Mode** — Toggle with smooth transitions
- 💾 **Local Storage** — Plans automatically saved
- 🔄 **Regenerate Plan** — Create a new plan anytime
- ⚡ **Smooth Animations** — Powered by Framer Motion
- 💬 **Daily Motivation Quote** — AI-generated fitness quotes

## 🛠️ Tech Stack

| Category       | Technology             |
| -------------- | ---------------------- |
| **Frontend**   | React 19.1.1 with Vite |
| **Styling**    | Tailwind CSS           |
| **Animations** | Framer Motion          |
| **AI/LLM**     | Google Gemini AI       |
| **Voice**      | Browser Speech API     |
| **Images**     | Unsplash               |
| **PDF Export** | jsPDF                  |
| **Icons**      | Lucide React           |

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone the repository**

```bash
git clone <your-repo-url>
cd ai-fitness-coach
```

2. **Install dependencies**

```bash
npm install
```

3. **Configure API Keys**

Create a `.env` file:

```env
# Required
VITE_GEMINI_API_KEY=your_gemini_api_key_here

# Recommended
VITE_UNSPLASH_ACCESS_KEY=your_unsplash_access_key_here
```

**Get Gemini API Key**: https://makersuite.google.com/app/apikey
**Get Unsplash Key**: https://unsplash.com/developers

4. **Start the development server**

```bash
npm run dev
```

5. **Open your browser**
   Navigate to `http://localhost:5173`

## 🔑 API Keys Setup

### 1. Google Gemini AI (Required - FREE)

- Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
- Create an API key
- Add to `.env` as `VITE_GEMINI_API_KEY`

### 2. Unsplash (Recommended - FREE)

- Visit [Unsplash Developers](https://unsplash.com/developers)
- Create an app and get your Access Key
- Add to `.env` as `VITE_UNSPLASH_ACCESS_KEY`

## 📦 Project Structure

```
ai-fitness-coach/
├── src/
│   ├── components/
│   │   ├── ThemeToggle.jsx
│   │   ├── MotivationQuote.jsx
│   │   ├── UserInputForm.jsx
│   │   ├── PlanDisplay.jsx
│   │   ├── VoicePlayer.jsx
│   │   └── ImageModal.jsx
│   ├── contexts/
│   │   ├── ThemeContext.jsx
│   │   └── AppContext.jsx
│   ├── utils/
│   │   ├── geminiApi.js
│   │   ├── voiceApi.js
│   │   ├── imageApi.js
│   │   └── pdfExport.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── .env
├── package.json
└── README.md
```

## 🎯 Usage

1. Fill in your personal fitness details
2. Click "Generate My Fitness Plan"
3. Wait for AI to create your personalized plan
4. Explore Workout, Diet, and AI Tips tabs
5. Click on exercises/meals to see images
6. Use voice feature to listen to your plan
7. Export to PDF to save your plan
8. Toggle dark mode for comfortable viewing

## 💰 API Costs

- **Gemini AI**: FREE (generous limits)
- **Unsplash**: FREE (50 requests/hour)
- **Browser TTS**: FREE (built-in)

**Total Cost: $0.00**

## 🔧 Development

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

### Lint Code

```bash
npm run lint
```

## ⚠️ Important Notes

- **Health Disclaimer**: Always consult with a healthcare professional before starting any fitness program
- **Internet Required**: AI features need internet connection
- **API Limits**: Free tiers have rate limits
- **Privacy**: All data stored locally in browser

## 🤝 Contributing

Contributions are welcome! Feel free to:

- Report bugs
- Suggest new features
- Submit pull requests

## 📄 License

This project is open source and available under the MIT License.

## 🙏 Acknowledgments

- **Google Gemini AI** for powerful LLM capabilities
- **Unsplash** for beautiful, high-quality photos
- **React & Vite** for amazing developer experience
- **Tailwind CSS** for rapid UI development
- **Framer Motion** for smooth animations

---

**Built with ❤️ by Amruthesh for your fitness journey** 💪

_Consistency is key! Your AI Fitness Coach is here to guide you every step of the way._
