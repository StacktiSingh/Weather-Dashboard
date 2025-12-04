# ☀️ SkyCast — Weather with Style

A modern, responsive Flask web app that displays real-time weather information for any city using the OpenWeatherMap API with a beautiful animated UI.

## ✨ Features

- 🌍 Real-time weather data for any city worldwide
- 🎨 Dynamic backgrounds that change based on weather conditions
- 🌡️ Temperature unit toggle (°C ↔ °F)
- 📱 Fully responsive design (mobile & desktop)
- ✨ Glassmorphism UI with smooth animations
- 🌅 Sunrise/sunset times
- 💨 Wind speed and humidity information
- ⚡ Fast and lightweight

## 🚀 Tech Stack

- **Backend**: Flask (Python)
- **Frontend**: HTML, Tailwind CSS, Vanilla JavaScript
- **API**: OpenWeatherMap (Free tier)
- **Fonts**: Google Fonts (Poppins)

## 📦 Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd skycast
```

2. Create a virtual environment:
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

3. Install dependencies:
```bash
pip install -r requirements.txt
```

4. Get your free API key from [OpenWeatherMap](https://openweathermap.org/api)

5. Create a `.env` file:
```bash
cp .env.example .env
```

6. Add your API key to `.env`:
```
OPENWEATHER_API_KEY=your_actual_api_key_here
```

## 🏃 Running the App

```bash
python app.py
```

Visit `http://localhost:5000` in your browser.

## 🌐 Deployment

### Deploy to Render

1. Create a new Web Service on [Render](https://render.com)
2. Connect your GitHub repository
3. Set the following:
   - **Build Command**: `pip install -r requirements.txt`
   - **Start Command**: `gunicorn app:app`
4. Add environment variable: `OPENWEATHER_API_KEY`

### Deploy to Railway

1. Create a new project on [Railway](https://railway.app)
2. Connect your GitHub repository
3. Add environment variable: `OPENWEATHER_API_KEY`
4. Railway will auto-detect Flask and deploy

## 📁 Project Structure

```
skycast/
├── app.py                 # Flask application
├── requirements.txt       # Python dependencies
├── .env.example          # Environment variables template
├── README.md             # Project documentation
├── templates/
│   ├── base.html         # Base template
│   └── index.html        # Main page
└── static/
    └── js/
        └── app.js        # Frontend JavaScript
```

## 🎨 Weather Conditions

The app dynamically changes backgrounds based on weather:

- ☀️ **Clear**: Warm sunny gradient
- ☁️ **Cloudy**: Cool blue-purple gradient
- 🌧️ **Rainy**: Bright blue gradient
- ❄️ **Snowy**: Soft white-blue gradient

## 📝 License

MIT License - feel free to use this project for learning or personal use.

## 🙏 Credits

- Weather data from [OpenWeatherMap](https://openweathermap.org/)
- Icons from OpenWeatherMap
- Fonts from [Google Fonts](https://fonts.google.com/)

---

**SkyCast — Your Daily Weather Companion** ☀️
