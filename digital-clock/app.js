// Multi-Timezone Digital Clock App

class DigitalClock {
  constructor() {
    this.is24Hour = false;
    this.darkMode = false;
    this.selectedTimezones = [...DEFAULT_TIMEZONES];
    this.allTimezones = TIMEZONES;
    
    this.init();
  }

  init() {
    this.cacheElements();
    this.loadSettings();
    this.attachEventListeners();
    this.renderTimezones();
    this.startClock();
    this.applyTheme();
  }

  cacheElements() {
    this.timezoneSearch = document.getElementById('timezoneSearch');
    this.addBtn = document.getElementById('addBtn');
    this.formatToggle = document.getElementById('formatToggle');
    this.formatText = document.getElementById('formatText');
    this.resetBtn = document.getElementById('resetBtn');
    this.darkModeBtn = document.getElementById('darkModeBtn');
    this.darkText = document.getElementById('darkText');
    this.mainClockDisplay = document.getElementById('mainClockDisplay');
    this.mainDate = document.getElementById('mainDate');
    this.timezonesGrid = document.getElementById('timezonesGrid');
    this.suggestions = document.getElementById('suggestions');
    this.timezoneModal = document.getElementById('timezoneModal');
    this.closeModal = document.getElementById('closeModal');
    this.timezoneList = document.getElementById('timezoneList');
  }

  attachEventListeners() {
    this.addBtn.addEventListener('click', () => this.openTimezoneModal());
    this.formatToggle.addEventListener('click', () => this.toggleFormat());
    this.resetBtn.addEventListener('click', () => this.resetTimezones());
    this.darkModeBtn.addEventListener('click', () => this.toggleDarkMode());
    this.closeModal.addEventListener('click', () => this.closeTimezoneModal());
    this.timezoneModal.addEventListener('click', (e) => {
      if (e.target === this.timezoneModal) this.closeTimezoneModal();
    });
    this.timezoneSearch.addEventListener('input', (e) => this.handleSearch(e));
  }

  handleSearch(e) {
    const query = e.target.value.toLowerCase().trim();
    if (query.length === 0) {
      this.suggestions.innerHTML = '';
      return;
    }

    const filtered = this.allTimezones.filter(tz => 
      tz.name.toLowerCase().includes(query) && 
      !this.selectedTimezones.includes(tz.name)
    );

    this.suggestions.innerHTML = '';
    filtered.slice(0, 8).forEach(tz => {
      const item = document.createElement('div');
      item.className = 'suggestion-item';
      item.textContent = tz.name;
      item.addEventListener('click', () => {
        this.addTimezone(tz.name);
        this.timezoneSearch.value = '';
        this.suggestions.innerHTML = '';
      });
      this.suggestions.appendChild(item);
    });
  }

  addTimezone(tzName) {
    if (!this.selectedTimezones.includes(tzName)) {
      this.selectedTimezones.push(tzName);
      this.saveSettings();
      this.renderTimezones();
    }
  }

  removeTimezone(tzName) {
    this.selectedTimezones = this.selectedTimezones.filter(tz => tz !== tzName);
    this.saveSettings();
    this.renderTimezones();
  }

  toggleFormat() {
    this.is24Hour = !this.is24Hour;
    this.formatText.textContent = this.is24Hour ? '24-Hour' : '12-Hour';
    this.saveSettings();
    this.updateClock();
  }

  toggleDarkMode() {
    this.darkMode = !this.darkMode;
    this.darkText.textContent = this.darkMode ? 'Light' : 'Dark';
    this.applyTheme();
    this.saveSettings();
  }

  applyTheme() {
    if (this.darkMode) {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }
  }

  resetTimezones() {
    this.selectedTimezones = [...DEFAULT_TIMEZONES];
    this.saveSettings();
    this.renderTimezones();
  }

  openTimezoneModal() {
    this.timezoneModal.classList.remove('hidden');
    this.populateTimezoneList();
  }

  closeTimezoneModal() {
    this.timezoneModal.classList.add('hidden');
  }

  populateTimezoneList() {
    this.timezoneList.innerHTML = '';
    this.allTimezones.forEach(tz => {
      const option = document.createElement('div');
      option.className = 'timezone-option';
      if (this.selectedTimezones.includes(tz.name)) {
        option.classList.add('selected');
      }

      const nameSpan = document.createElement('span');
      nameSpan.className = 'timezone-option-name';
      nameSpan.textContent = tz.name;

      const offsetSpan = document.createElement('span');
      offsetSpan.textContent = tz.offset;

      const checkSpan = document.createElement('span');
      checkSpan.className = 'timezone-option-check';
      checkSpan.textContent = this.selectedTimezones.includes(tz.name) ? '✓' : '';

      option.appendChild(nameSpan);
      option.appendChild(offsetSpan);
      option.appendChild(checkSpan);

      option.addEventListener('click', () => {
        if (this.selectedTimezones.includes(tz.name)) {
          this.removeTimezone(tz.name);
        } else {
          this.addTimezone(tz.name);
        }
        this.populateTimezoneList();
      });

      this.timezoneList.appendChild(option);
    });
  }

  renderTimezones() {
    this.timezonesGrid.innerHTML = '';
    
    this.selectedTimezones.forEach(tzName => {
      const card = this.createTimezoneCard(tzName);
      this.timezonesGrid.appendChild(card);
    });
  }

  createTimezoneCard(tzName) {
    const card = document.createElement('div');
    card.className = 'timezone-card';
    card.id = `tz-${tzName}`;

    const header = document.createElement('div');
    header.className = 'timezone-header';

    const info = document.createElement('div');
    info.className = 'timezone-info';
    info.innerHTML = `
      <h3>${tzName === 'UTC' ? 'Coordinated Universal Time' : tzName.split('/')[1].replace(/_/g, ' ')}</h3>
      <p>${tzName}</p>
    `;

    const removeBtn = document.createElement('button');
    removeBtn.className = 'remove-btn';
    removeBtn.innerHTML = '<i class="fas fa-times"></i>';
    removeBtn.addEventListener('click', () => this.removeTimezone(tzName));

    header.appendChild(info);
    if (tzName !== 'UTC') {
      header.appendChild(removeBtn);
    }

    const timeDisplay = document.createElement('div');
    timeDisplay.className = 'timezone-time';
    timeDisplay.id = `time-${tzName}`;
    timeDisplay.textContent = '00:00:00';

    const dateDisplay = document.createElement('div');
    dateDisplay.className = 'timezone-date';
    dateDisplay.id = `date-${tzName}`;

    const details = document.createElement('div');
    details.className = 'timezone-details';
    details.innerHTML = `
      <div class="detail-item">
        <div class="detail-label">Day of Week</div>
        <div class="detail-value" id="dow-${tzName}">Monday</div>
      </div>
      <div class="detail-item">
        <div class="detail-label">12AM/PM</div>
        <div class="detail-value" id="ampm-${tzName}">AM</div>
      </div>
      <div class="detail-item">
        <div class="detail-label">UTC Offset</div>
        <div class="detail-value" id="offset-${tzName}">+0</div>
      </div>
      <div class="detail-item">
        <div class="detail-label">Week</div>
        <div class="detail-value" id="week-${tzName}">1</div>
      </div>
    `;

    card.appendChild(header);
    card.appendChild(timeDisplay);
    card.appendChild(dateDisplay);
    card.appendChild(details);

    return card;
  }

  startClock() {
    this.updateClock();
    setInterval(() => this.updateClock(), 1000);
  }

  updateClock() {
    const now = new Date();
    this.updateMainClock(now);
    this.updateTimezoneClock(now);
  }

  updateMainClock(now) {
    const utcHours = String(now.getUTCHours()).padStart(2, '0');
    const utcMinutes = String(now.getUTCMinutes()).padStart(2, '0');
    const utcSeconds = String(now.getUTCSeconds()).padStart(2, '0');

    this.mainClockDisplay.textContent = `${utcHours}:${utcMinutes}:${utcSeconds}`;
    this.mainDate.textContent = this.formatDate(now, 'UTC');
  }

  updateTimezoneClock(now) {
    this.selectedTimezones.forEach(tzName => {
      if (tzName === 'UTC') return;

      const tzTime = this.getTimeInTimezone(now, tzName);
      if (!tzTime) return;

      const timeDisplay = document.getElementById(`time-${tzName}`);
      const dateDisplay = document.getElementById(`date-${tzName}`);
      const dowDisplay = document.getElementById(`dow-${tzName}`);
      const ampmDisplay = document.getElementById(`ampm-${tzName}`);
      const offsetDisplay = document.getElementById(`offset-${tzName}`);
      const weekDisplay = document.getElementById(`week-${tzName}`);

      if (timeDisplay) {
        const timeStr = this.formatTime(tzTime);
        timeDisplay.textContent = timeStr;
      }

      if (dateDisplay) {
        dateDisplay.textContent = this.formatDate(tzTime, tzName);
      }

      if (dowDisplay) {
        dowDisplay.textContent = this.getDayOfWeek(tzTime);
      }

      if (ampmDisplay) {
        ampmDisplay.textContent = tzTime.getHours() >= 12 ? 'PM' : 'AM';
      }

      if (offsetDisplay) {
        const offset = this.getUTCOffset(tzTime, tzName);
        offsetDisplay.textContent = offset;
      }

      if (weekDisplay) {
        const week = this.getWeekNumber(tzTime);
        weekDisplay.textContent = `Week ${week}`;
      }
    });
  }

  formatTime(date) {
    let hours = date.getHours();
    let minutes = String(date.getMinutes()).padStart(2, '0');
    let seconds = String(date.getSeconds()).padStart(2, '0');

    if (!this.is24Hour) {
      hours = hours % 12 || 12;
    }

    hours = String(hours).padStart(2, '0');
    return `${hours}:${minutes}:${seconds}`;
  }

  formatDate(date, tzName) {
    const options = { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric',
      timeZone: tzName === 'UTC' ? 'UTC' : tzName
    };
    return new Intl.DateTimeFormat('en-US', options).format(date);
  }

  getTimeInTimezone(now, tzName) {
    try {
      const formatter = new Intl.DateTimeFormat('en-US', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
        timeZone: tzName
      });

      const parts = formatter.formatToParts(now);
      const values = {};
      parts.forEach(part => {
        values[part.type] = part.value;
      });

      const tzDate = new Date(
        `${values.year}-${values.month}-${values.day}T${values.hour}:${values.minute}:${values.second}Z`
      );

      return tzDate;
    } catch (error) {
      return null;
    }
  }

  getDayOfWeek(date) {
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    return days[date.getDay()];
  }

  getUTCOffset(date, tzName) {
    try {
      const formatter = new Intl.DateTimeFormat('en-US', {
        timeZone: tzName,
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
      });

      const parts = formatter.formatToParts(date);
      const tzDateStr = `${parts.find(p => p.type === 'year').value}-${parts.find(p => p.type === 'month').value}-${parts.find(p => p.type === 'day').value}T${parts.find(p => p.type === 'hour').value}:${parts.find(p => p.type === 'minute').value}:${parts.find(p => p.type === 'second').value}`;
      
      const tzDate = new Date(tzDateStr);
      const utcDate = new Date(date.toLocaleString('en-US', { timeZone: 'UTC' }));
      
      const diff = (tzDate - utcDate) / (1000 * 60); // difference in minutes
      const hours = Math.floor(Math.abs(diff) / 60);
      const minutes = Math.abs(diff) % 60;
      const sign = diff >= 0 ? '+' : '-';
      
      return minutes > 0 ? `${sign}${hours}:${String(minutes).padStart(2, '0')}` : `${sign}${hours}`;
    } catch (error) {
      return '+0';
    }
  }

  getWeekNumber(date) {
    const d = new Date(date);
    d.setHours(0, 0, 0, 0);
    d.setDate(d.getDate() + 4 - (d.getDay() || 7));
    const yearStart = new Date(d.getFullYear(), 0, 1);
    const weekNumber = Math.ceil((((d - yearStart) / 86400000) + 1) / 7);
    return weekNumber;
  }

  saveSettings() {
    const settings = {
      selectedTimezones: this.selectedTimezones,
      is24Hour: this.is24Hour,
      darkMode: this.darkMode
    };
    localStorage.setItem('clockSettings', JSON.stringify(settings));
  }

  loadSettings() {
    const saved = localStorage.getItem('clockSettings');
    if (saved) {
      const settings = JSON.parse(saved);
      this.selectedTimezones = settings.selectedTimezones || this.selectedTimezones;
      this.is24Hour = settings.is24Hour || false;
      this.darkMode = settings.darkMode || false;
      this.formatText.textContent = this.is24Hour ? '24-Hour' : '12-Hour';
      this.darkText.textContent = this.darkMode ? 'Light' : 'Dark';
    }
  }
}

// Initialize the clock when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  new DigitalClock();
});