# Auto Scroll Reader

A lightweight Chrome/Brave browser extension that automatically scrolls web pages and local files while you read, with adjustable speed controls. Perfect for long articles, research papers, and e-books.

## 🎯 Why I Built This

After countless nights reading research papers, technical articles, and digital books, my fingers genuinely hurt from constantly scrolling on my laptop's trackpad. The repetitive motion became painful enough that I needed a solution. This extension was born from that simple need—let the page scroll itself while I focus on reading.

## ✨ Features

- **Smooth Auto-Scrolling**: Silky smooth 60 FPS scrolling with adjustable speed (1-200 pixels/second)
- **Keyboard Shortcuts**: Control everything without touching your mouse
  - `Space`: Start/Stop scrolling
  - `Ctrl + ↑/↓`: Adjust speed up/down
  - `Ctrl + R`: Reset to top of page
- **Visual Controls**: Popup interface with speed slider and preset buttons
- **Speed Presets**: Quick access to Very Slow (5), Slow (15), Medium (30), and Fast (60)
- **Remembers Settings**: Your speed preference persists across browser sessions
- **Works Everywhere**: All websites plus local HTML files and PDFs
- **Auto-Stop**: Automatically stops when reaching the bottom of the page
- **Lightweight**: Minimal resource usage, no tracking, no ads

## 📦 Installation

### From Source (Recommended)

1. **Download the extension**
   ```bash
   git clone https://github.com/KRISHNA-12082006/dev_home/new/main/auto-scroll-extension.git
   cd auto-scroll-extension
   ```

2. **Load in Chrome/Brave/Comet**
   - Open `chrome://extensions/` (or `brave://extensions/`) ...
   - Enable **Developer mode** (toggle in top-right corner)
   - Click **Load unpacked**
   - Select the `auto-scroll-extension` folder

3. **Enable File Access** (for local files)
   - In `chrome://extensions/`, find "Auto Scroll Extension"
   - Click **Details**
   - Enable **Allow access to file URLs**

### From Chrome Web Store

_Coming soon!_

## 🚀 Usage

### Quick Start

1. Click the extension icon in your toolbar
2. Click **Start Scrolling** or press `Space`
3. Adjust speed with the slider or use presets
4. Focus on reading while the page scrolls automatically

### Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `Space` | Toggle scrolling on/off |
| `Ctrl + ↑` | Decrease speed |
| `Ctrl + ↓` | Increase speed |
| `Ctrl + R` | Reset to top of page |

### Tips for Best Experience

- **For casual reading**: Use the "Slow" preset (15 px/s)
- **For technical content**: Use "Very Slow" (5 px/s) to have time to digest complex information
- **For skimming**: Use "Fast" (60 px/s) or adjust the slider to your preferred speed
- **Reading PDFs**: Enable file access permissions and open local PDF files in your browser

## 🛠️ Technical Details

### Files Structure

```
auto-scroll-extension/
├── manifest.json       # Extension configuration
├── content.js          # Core scrolling logic
├── popup.html          # Popup interface
├── popup.css           # Popup styling
├── popup.js            # Popup controls
├── icon16.png          # Toolbar icon (16x16)
├── icon48.png          # Extensions page icon (48x48)
└── icon128.png         # Web Store icon (128x128)
```

### Permissions Explained

- **storage**: Saves your speed preferences locally
- **activeTab**: Allows scrolling the current page you're viewing
- **host_permissions**: Works on all websites and local files

### Browser Compatibility

✅ Chrome (Version 88+)  
✅ Brave (Version 1.20+)  
✅ Edge (Version 88+)  
✅ Other Chromium-based browsers  

## 🤝 Contributing

Contributions are welcome! Here are some ways you can help:

- 🐛 Report bugs by opening an issue
- 💡 Suggest new features or improvements
- 🔧 Submit pull requests for bug fixes or features
- 📖 Improve documentation
- ⭐ Star this repo if you find it useful

### Development Setup

1. Fork this repository
2. Make your changes
3. Test thoroughly in Chrome/Brave
4. Submit a pull request with a clear description

### Ideas for Contributions

- [ ] Add smooth acceleration/deceleration curves
- [ ] Implement auto-pause at headings or sections
- [ ] Add focus mode that highlights current reading position
- [ ] Support for reading mode/reader view
- [ ] Dark mode for the popup interface
- [ ] Custom keyboard shortcut configuration
- [ ] Reading statistics (words per minute, time spent)

## 📝 License

MIT License - feel free to use, modify, and distribute as you like.

## 🙏 Acknowledgments

Built out of necessity and shared in the hope it helps others who experience the same finger fatigue from endless scrolling. Special thanks to the Chrome Extensions community for excellent documentation and support.

---

**Made with ❤️ for tired fingers everywhere**

If this extension helped you, consider ⭐ starring the repo!
