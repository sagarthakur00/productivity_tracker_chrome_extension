const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });

const app = express();
const port = process.env.PORT || 3000;

// --- Middleware ---
app.use(cors());
app.use(express.json());

// --- MongoDB Connection ---
// MongoDB URI is loaded from environment variables
const mongoURI = process.env.MONGODB_URI;

if (!mongoURI) {
  console.error('MONGODB_URI environment variable is not set');
  process.exit(1);
}
mongoose.connect(mongoURI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('MongoDB connected successfully'))
  .catch(err => console.log('MongoDB connection error:', err));

// --- Mongoose Schema and Model ---
const siteSchema = new mongoose.Schema({
  url: { type: String, required: true },
  timeSpent: { type: Number, default: 0 }, // in seconds
  category: { type: String, default: 'Uncategorized' },
  lastVisit: { type: Date, default: Date.now }
});

const Site = mongoose.model('Site', siteSchema);

// --- API Routes ---

// GET: Fetch all tracked site data
app.get('/api/data', async (req, res) => {
  try {
    const sites = await Site.find({});
    res.json(sites);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching data', error: err });
  }
});

// POST: Add or update site data
app.post('/api/data', async (req, res) => {
  const { url, timeSpent } = req.body;

  if (!url || timeSpent === undefined) {
    return res.status(400).json({ message: 'URL and timeSpent are required.' });
  }

  try {
    let site = await Site.findOne({ url: url });

    if (site) {
      // If site exists, update time spent
      site.timeSpent += timeSpent;
      site.lastVisit = Date.now();
    } else {
      // If site is new, create it
      const category = classifyUrl(url);
      site = new Site({ url, timeSpent, category });
    }
    
    await site.save();
    res.status(201).json(site);
  } catch (err) {
    res.status(500).json({ message: 'Error saving data', error: err });
  }
});

// --- Helper Function to Classify URLs ---
function classifyUrl(url) {
    const productiveSites = ['github.com', 'stackoverflow.com', 'developer.mozilla.org', 'freecodecamp.org', 'codepen.io'];
    const unproductiveSites = ['facebook.com', 'twitter.com', 'instagram.com', 'youtube.com', 'reddit.com'];

    const domain = new URL(url).hostname.replace('www.', '');

    if (productiveSites.includes(domain)) {
        return 'Productive';
    }
    if (unproductiveSites.includes(domain)) {
        return 'Unproductive';
    }
    return 'Neutral';
}


// --- Start Server ---
app.listen(port, () => {
  console.log(`Server is running on port: ${port}`);
});
