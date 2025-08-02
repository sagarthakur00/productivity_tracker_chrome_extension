ocument.addEventListener('DOMContentLoaded', function() {
  const dashboardButton = document.getElementById('dashboardButton');

  dashboardButton.addEventListener('click', function() {
    // IMPORTANT: This should be the URL where your React dashboard is running
    chrome.tabs.create({ url: 'http://localhost:3001' }); 
  });
});