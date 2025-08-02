const API_ENDPOINT = 'http://localhost:3000/api/data'; // IMPORTANT: Match your backend port
const TRACKING_INTERVAL_MINUTES = 1; // How often to send data to the backend

let activeTabInfo = {
  tabId: null,
  url: null,
  startTime: null
};

// --- Main Tracking Logic ---

// Fired when the user switches to a different tab
chrome.tabs.onActivated.addListener(activeInfo => {
  handleTabChange(activeInfo.tabId);
});

// Fired when a tab is updated (e.g., new URL)
chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  // We only care if the URL changes and the tab is active
  if (tabId === activeTabInfo.tabId && changeInfo.url) {
    handleTabChange(tabId);
  }
});

// Fired when the window focus changes
chrome.windows.onFocusChanged.addListener(windowId => {
  // If window is closed or not a normal window, stop tracking
  if (windowId === chrome.windows.WINDOW_ID_NONE) {
    trackTimeSpent();
    activeTabInfo = { tabId: null, url: null, startTime: null };
    return;
  }
  // Otherwise, treat it like a tab change
  chrome.tabs.query({ active: true, windowId: windowId }, (tabs) => {
    if (tabs[0]) {
      handleTabChange(tabs[0].id);
    }
  });
});

async function handleTabChange(tabId) {
  // First, record the time spent on the *previous* tab
  await trackTimeSpent();

  // Then, start tracking the new tab
  try {
    const tab = await chrome.tabs.get(tabId);
    // Only track http/https tabs
    if (tab && tab.url && tab.url.startsWith('http')) {
      activeTabInfo = {
        tabId: tab.id,
        url: tab.url,
        startTime: new Date().getTime()
      };
    } else {
      activeTabInfo = { tabId: null, url: null, startTime: null };
    }
  } catch (error) {
    console.log(`Could not get tab info: ${error}`);
    activeTabInfo = { tabId: null, url: null, startTime: null };
  }
}

async function trackTimeSpent() {
  if (!activeTabInfo.url || !activeTabInfo.startTime) {
    return; // Nothing to track
  }

  const endTime = new Date().getTime();
  const timeSpentSeconds = Math.round((endTime - activeTabInfo.startTime) / 1000);

  if (timeSpentSeconds < 1) {
    return; // Don't track very short visits
  }

  const urlToTrack = activeTabInfo.url;

  // Save data to local storage buffer
  const { timeData = {} } = await chrome.storage.local.get('timeData');
  const domain = new URL(urlToTrack).hostname;

  if (!timeData[domain]) {
    timeData[domain] = { timeSpent: 0, url: urlToTrack };
  }
  timeData[domain].timeSpent += timeSpentSeconds;

  await chrome.storage.local.set({ timeData });
}


// --- Sending Data to Backend ---

// Create an alarm that fires periodically
chrome.alarms.create('sendDataAlarm', {
  delayInMinutes: TRACKING_INTERVAL_MINUTES,
  periodInMinutes: TRACKING_INTERVAL_MINUTES
});

// Add a listener for when the alarm fires
chrome.alarms.onAlarm.addListener(async (alarm) => {
  if (alarm.name === 'sendDataAlarm') {
    await sendDataToBackend();
  }
});

async function sendDataToBackend() {
  // First, track any time spent on the currently active tab
  await trackTimeSpent();
  // Reset the start time for the active tab to now
  if (activeTabInfo.startTime) {
    activeTabInfo.startTime = new Date().getTime();
  }

  const { timeData } = await chrome.storage.local.get('timeData');

  if (!timeData || Object.keys(timeData).length === 0) {
    console.log('No data to send.');
    return;
  }

  console.log('Sending data to backend:', timeData);

  for (const domain in timeData) {
    const data = timeData[domain];
    try {
      const response = await fetch(API_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: data.url, timeSpent: data.timeSpent })
      });
      if (!response.ok) {
        console.error('Failed to send data for', domain, response.statusText);
      }
    } catch (error) {
      console.error('Error sending data:', error);
    }
  }

  // Clear the local storage buffer after sending
  await chrome.storage.local.remove('timeData');
}