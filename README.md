# 🚀 Productivity Tracker

A comprehensive productivity tracking system that helps you monitor your web browsing habits and analyze time spent on different websites. This project consists of a Chrome extension, a React frontend dashboard, and a Node.js backend with MongoDB integration.

## 📋 Table of Contents

- [Features](#features)
- [Architecture](#architecture)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Usage](#usage)
- [API Documentation](#api-documentation)
- [Project Structure](#project-structure)
- [Technologies Used](#technologies-used)
- [Contributing](#contributing)
- [License](#license)

## ✨ Features

- **Real-time Website Tracking**: Automatically tracks time spent on different websites
- **Smart Categorization**: Automatically categorizes websites as Productive, Unproductive, or Neutral
- **Chrome Extension**: Seamless integration with your browser
- **Interactive Dashboard**: Beautiful React-based dashboard to visualize your productivity data
- **Data Persistence**: MongoDB integration for reliable data storage
- **RESTful API**: Clean API endpoints for data management

## 🏗️ Architecture

```
productivity_tracker/
├── extension/          # Chrome Extension
├── frontend/           # React Dashboard
└── backend_productivity/  # Node.js API Server
```

The system works by:
1. **Chrome Extension** tracks browsing activity and sends data to the backend
2. **Backend API** processes and stores data in MongoDB
3. **Frontend Dashboard** fetches and visualizes the productivity data

## 🔧 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v14 or higher)
- **npm** or **yarn**
- **MongoDB Atlas account** (or local MongoDB instance)
- **Google Chrome** browser

## 🚀 Installation

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/productivity_tracker.git
cd productivity_tracker
```

### 2. Backend Setup

```bash
cd backend_productivity
npm install
```

**Configure Environment Variables:**
1. Create a MongoDB Atlas account at [mongodb.com](https://www.mongodb.com/)
2. Create a new cluster and database
3. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
4. Update the `.env` file with your MongoDB connection string:
   ```env
   MONGODB_URI=your-mongodb-connection-string-here
   PORT=3000
   NODE_ENV=development
   ```

**Start the backend server:**
```bash
npm start
# or
node server.js
```

The server will run on `http://localhost:3000`

### 3. Frontend Setup

```bash
cd ../frontend
npm install
npm start
```

The React app will run on `http://localhost:3000` (or the next available port)

### 4. Chrome Extension Setup

1. Open Google Chrome
2. Navigate to `chrome://extensions/`
3. Enable "Developer mode" (toggle in top right)
4. Click "Load unpacked"
5. Select the `extension/` folder from this project
6. The extension should now appear in your browser toolbar

## 📖 Usage

### Getting Started

1. **Install the Chrome Extension** following the steps above
2. **Start the Backend Server** (`node server.js` in `backend_productivity/`)
3. **Launch the Frontend Dashboard** (`npm start` in `frontend/`)
4. **Browse the web normally** - the extension will automatically track your activity

### Using the Extension

- Click the extension icon in your browser toolbar to see a quick popup
- The extension automatically categorizes websites and tracks time spent
- Data is automatically synced to your backend server

### Using the Dashboard

- Access the dashboard at `http://localhost:3000` (frontend)
- View detailed analytics of your browsing habits
- See categorized time spent on different types of websites
- Analyze productivity patterns over time

## 📚 API Documentation

### Base URL
```
http://localhost:3000/api
```

### Endpoints

#### GET `/api/data`
Fetch all tracked website data

**Response:**
```json
[
  {
    "_id": "...",
    "url": "github.com",
    "timeSpent": 3600,
    "category": "Productive",
    "lastVisit": "2025-08-03T10:30:00.000Z"
  }
]
```

#### POST `/api/data`
Add or update website tracking data

**Request Body:**
```json
{
  "url": "example.com",
  "timeSpent": 300
}
```

**Response:**
```json
{
  "_id": "...",
  "url": "example.com",
  "timeSpent": 300,
  "category": "Neutral",
  "lastVisit": "2025-08-03T10:30:00.000Z"
}
```

## 📁 Project Structure

```
productivity_tracker/
├── README.md
├── .gitignore             # Git ignore rules
├── backend_productivity/
│   ├── package.json
│   ├── server.js          # Main server file
│   ├── .env               # Environment variables (not in git)
│   ├── .env.example       # Environment template
│   └── node_modules/
├── extension/
│   ├── manifest.json      # Extension configuration
│   ├── background.js      # Background script
│   ├── popup.html         # Extension popup UI
│   ├── popup.js           # Popup functionality
│   ├── popup.css          # Popup styling
│   └── icons/             # Extension icons
└── frontend/
    ├── package.json
    ├── src/               # React source code
    ├── public/            # Static assets
    └── node_modules/
```

## 🛠️ Technologies Used

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - MongoDB object modeling
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment variable management

### Frontend
- **React** - UI library
- **JavaScript/JSX** - Programming language
- **CSS** - Styling
- **HTML** - Markup

### Chrome Extension
- **Vanilla JavaScript** - Core functionality
- **Chrome Extensions API** - Browser integration
- **HTML/CSS** - UI components

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 🔒 Security Notes

- **Environment Variables**: This project uses `.env` files to store sensitive data like MongoDB connection strings securely
- **Protected Files**: The `.gitignore` file ensures that sensitive files (`.env`, `node_modules`, etc.) are not committed to version control
- **Setup Security**: Always copy `.env.example` to `.env` and update with your actual credentials
- **API Security**: Consider implementing authentication for production use
- **Data Privacy**: Ensure user consent for tracking browsing data

## 🐛 Troubleshooting

### Common Issues

1. **Port 5000 already in use**: The server is configured to use port 3000 to avoid conflicts with macOS Control Center
2. **MongoDB connection error**: Ensure your connection string is correct and properly URL-encoded
3. **Extension not loading**: Check that developer mode is enabled in Chrome extensions

### Getting Help

If you encounter any issues:
1. Check the console logs in both the browser and terminal
2. Ensure all dependencies are installed (`npm install`)
3. Verify that MongoDB is accessible with your connection string
4. Check that no other services are using the same ports

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**Sagar Singh**
- GitHub: [@yourusername](https://github.com/yourusername)

## 🙏 Acknowledgments

- Thanks to the MongoDB team for their excellent database service
- React team for the amazing frontend framework
- Chrome Extensions API documentation and community

---

⭐ If this project helped you, please give it a star on GitHub!
