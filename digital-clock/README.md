# Multi-Timezone Digital Clock

A beautiful, feature-rich digital clock application that displays the current time across multiple time zones with real-time updates.

## ✨ Features

### 🕐 Clock Features
- **Real-time Updates**: Clock updates every second with accurate time display
- **Multiple Timezones**: Display time for any timezone in the world
- **UTC/GMT Reference**: Main clock always shows UTC/GMT time
- **24/12 Hour Format**: Toggle between 24-hour and 12-hour (AM/PM) format
- **Detailed Information**: Each timezone shows:
  - Current time with seconds
  - Full date (weekday, month, day, year)
  - Day of the week
  - AM/PM indicator
  - UTC offset
  - Week number

### 🎨 User Interface
- **Beautiful Design**: Modern gradient background with glassmorphism effects
- **Dark Mode**: Toggle between light and dark themes
- **Responsive Layout**: Perfect on desktop, tablet, and mobile devices
- **Smooth Animations**: Elegant transitions and hover effects
- **Timezone Search**: Search and add any timezone with autocomplete
- **Quick Access**: Timezone dropdown modal with all available timezones

### 💾 Data Persistence
- **Local Storage**: Your selected timezones and preferences are saved
- **Auto-restore**: Settings automatically load when you revisit
- **Default Timezones**: Easy reset to default global timezones

## 🚀 Getting Started

### Installation
1. Simply open `index.html` in your web browser
2. No server or dependencies required!
3. Works completely offline

### Basic Usage

#### Adding Timezones
1. **Search Method**: Type a timezone name in the search box (e.g., "Tokyo", "New York")
2. **Modal Method**: Click the "+" button to open the timezone selector modal
3. **Autocomplete**: Select from dropdown suggestions as you type

#### Controlling the Clock
- **Format Toggle**: Switch between 12-hour and 24-hour format
- **Dark Mode**: Toggle dark theme for comfortable viewing
- **Reset**: Restore default timezones
- **Remove**: Click the X button on any timezone card to remove it

## 📍 Supported Timezones

The app includes 150+ timezones across:
- **Africa**: 50+ timezones
- **Americas**: 20+ timezones
- **Asia**: 30+ timezones
- **Europe**: 25+ timezones
- **Pacific**: 10+ timezones

### Popular Timezones
- America/New_York (EST/EDT)
- America/Los_Angeles (PST/PDT)
- America/Chicago (CST/CDT)
- America/Denver (MST/MDT)
- Europe/London (GMT/BST)
- Europe/Paris (CET/CEST)
- Europe/Moscow (MSK)
- Asia/Tokyo (JST)
- Asia/Shanghai (CST)
- Asia/Hong_Kong (HKT)
- Asia/Kolkata (IST)
- Asia/Bangkok (ICT)
- Asia/Singapore (SGT)
- Australia/Sydney (AEDT/AEST)
- Australia/Melbourne (AEDT/AEST)
- Pacific/Auckland (NZDT/NZST)

## 📁 File Structure

```
digital-clock/
├── index.html       # Main HTML structure
├── styles.css       # Styling and responsive design
├── app.js          # Main application logic
├── timezones.js    # Timezone data and constants
└── README.md       # Documentation
```

## 🔧 Technical Details

### Technologies Used
- **HTML5**: Semantic markup
- **CSS3**: Gradients, animations, flexbox, grid
- **Vanilla JavaScript**: No dependencies
- **LocalStorage API**: For settings persistence
- **Intl API**: For accurate timezone handling

### Browser Support
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 💡 How It Works

### Timezone Calculation
The app uses the JavaScript `Intl.DateTimeFormat` API with the `timeZone` option to accurately display time in any timezone without external libraries.

### Real-time Updates
- Clock updates every 1000ms (1 second)
- All timezone conversions are recalculated in real-time
- Efficient DOM updates to minimize redraws

### Data Storage
- Settings stored in browser's LocalStorage
- Automatic loading on page refresh
- No server communication required

## 🎯 Use Cases

- **Remote Teams**: Monitor team members' local times across offices
- **Travel Planning**: Check time in destination cities before booking
- **Global Communications**: Coordinate calls across timezones
- **Finance**: Track market opening/closing times worldwide
- **Learning**: Understand how timezones work visually
- **Personal**: Keep track of family in different timezones

## ⌨️ Keyboard Shortcuts

- **Enter**: Add timezone from search box
- **Escape**: Close timezone modal

## 🌟 Features Highlights

### Smart Search
- Search by city ("Tokyo") or timezone name ("Asia/Tokyo")
- Real-time suggestions as you type
- Prevents duplicate timezone additions

### Detailed Information Display
- Hour, minute, and second accuracy
- UTC offset calculation
- Week number calculation
- Day of week display
- AM/PM indication

### Responsive Design
- **Desktop**: Multi-column grid layout
- **Tablet**: 2-3 column layout
- **Mobile**: Single column layout
- Touch-friendly controls

## 🎨 Customization

### Changing Default Timezones
Edit `timezones.js` and modify the `DEFAULT_TIMEZONES` array:

```javascript
const DEFAULT_TIMEZONES = [
  'UTC',
  'America/New_York',
  'Europe/London',
  'Asia/Tokyo',
  // Add more...
];
```

### Color Scheme
Modify CSS variables in `styles.css` for custom colors.

## 🐛 Troubleshooting

### Clock not updating
- Refresh the page
- Clear browser cache
- Check browser console for errors

### Timezone not found
- Use the timezone modal to browse available timezones
- Try searching with different keywords
- Check timezone name spelling

### Settings not saving
- Check if LocalStorage is enabled
- Clear browser data might reset settings
- Retry adding timezones

## 📝 Notes

- The app works completely offline
- No API calls are made
- All calculations are done client-side
- First load uses default timezones
- Settings persist across browser sessions

## 🔐 Privacy

- No data is sent to any server
- Settings only stored locally in your browser
- No tracking or analytics
- No cookies (except LocalStorage)

## 📄 License

Open source and free to use!

## 🤝 Contributing

Feel free to modify and enhance this project for your needs!

## 📮 Support

For issues or suggestions, please check the code comments and documentation.
