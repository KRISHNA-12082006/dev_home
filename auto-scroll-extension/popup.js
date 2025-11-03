const toggleBtn = document.getElementById('toggleBtn');
const speedSlider = document.getElementById('speedSlider');
const speedValue = document.getElementById('speedValue');
const presetButtons = document.querySelectorAll('.btn-small');

let isScrolling = false;

// Load saved state
chrome.storage.local.get(['isScrolling', 'speed'], (data) => {
  isScrolling = data.isScrolling || false;
  const speed = data.speed || 30;
  
  speedSlider.value = speed;
  speedValue.textContent = speed;
  updateButtonState();
});

// Toggle scrolling
toggleBtn.addEventListener('click', () => {
  isScrolling = !isScrolling;
  chrome.storage.local.set({ isScrolling });
  
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    chrome.tabs.sendMessage(tabs[0].id, { 
      action: isScrolling ? 'start' : 'stop' 
    });
  });
  
  updateButtonState();
});

// Speed slider
speedSlider.addEventListener('input', (e) => {
  const speed = parseInt(e.target.value);
  speedValue.textContent = speed;
  chrome.storage.local.set({ speed });
  
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    chrome.tabs.sendMessage(tabs[0].id, { 
      action: 'setSpeed', 
      speed: speed 
    });
  });
});

// Preset buttons
presetButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    const speed = parseInt(btn.dataset.speed);
    speedSlider.value = speed;
    speedValue.textContent = speed;
    chrome.storage.local.set({ speed });
    
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      chrome.tabs.sendMessage(tabs[0].id, { 
        action: 'setSpeed', 
        speed: speed 
      });
    });
  });
});

function updateButtonState() {
  if (isScrolling) {
    toggleBtn.textContent = 'Stop Scrolling';
    toggleBtn.classList.add('active');
  } else {
    toggleBtn.textContent = 'Start Scrolling';
    toggleBtn.classList.remove('active');
  }
}