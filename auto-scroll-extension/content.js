let scrollInterval = null;
let scrollSpeed = 30; // higher = faster
let isScrolling = false;
let pauseTime = 200; // ms pause between scrolls when speed is low

// Load saved settings
chrome.storage.local.get(['speed', 'isScrolling'], (data) => {
  scrollSpeed = data.speed || 30;
  if (data.isScrolling) {
    startScrolling();
  }
});

// Listen for messages from popup
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'start') {
    startScrolling();
  } else if (request.action === 'stop') {
    stopScrolling();
  } else if (request.action === 'setSpeed') {
    scrollSpeed = request.speed;
    if (isScrolling) {
      stopScrolling();
      startScrolling();
    }
  }
});

function startScrolling() {
  if (scrollInterval) return;
  isScrolling = true;

  const baseFrameRate = 60; // 60 FPS
  const pixelsPerFrame = Math.max(scrollSpeed / baseFrameRate, 1); // ensure at least 1px per move

  let lastScrollTime = 0;

  scrollInterval = setInterval(() => {
    const now = Date.now();

    // compute dynamic pause based on speed
    const effectivePause = pauseTime * (30 / Math.max(scrollSpeed, 1)); 
    if (now - lastScrollTime < effectivePause) return;

    window.scrollBy({
      top: pixelsPerFrame,
      behavior: 'auto'
    });

    lastScrollTime = now;

    // Auto-stop at bottom
    if ((window.innerHeight + window.scrollY) >= document.body.scrollHeight) {
      stopScrolling();
      chrome.storage.local.set({ isScrolling: false });
    }
  }, 1000 / baseFrameRate);
}

function stopScrolling() {
  if (scrollInterval) {
    clearInterval(scrollInterval);
    scrollInterval = null;
  }
  isScrolling = false;
}

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
  if (e.code === 'Space' && !['INPUT', 'TEXTAREA'].includes(e.target.tagName)) {
    e.preventDefault();
    if (isScrolling) {
      stopScrolling();
      chrome.storage.local.set({ isScrolling: false });
    } else {
      startScrolling();
      chrome.storage.local.set({ isScrolling: true });
    }
  }

  if (e.code === 'ArrowUp' && e.ctrlKey) {
    e.preventDefault();
    scrollSpeed = Math.max(1, scrollSpeed - 1);
    chrome.storage.local.set({ speed: scrollSpeed });
    if (isScrolling) {
      stopScrolling();
      startScrolling();
    }
  }

  if (e.code === 'ArrowDown' && e.ctrlKey) {
    e.preventDefault();
    scrollSpeed = Math.min(200, scrollSpeed + 1);
    chrome.storage.local.set({ speed: scrollSpeed });
    if (isScrolling) {
      stopScrolling();
      startScrolling();
    }
  }

  if (e.code === 'KeyR' && e.ctrlKey) {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
});

window.addEventListener('beforeunload', () => {
  stopScrolling();
});
