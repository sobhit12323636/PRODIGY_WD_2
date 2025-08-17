class Stopwatch {
    constructor() {
        this.isRunning = false;
        this.startTime = 0;
        this.elapsedTime = 0;
        this.laps = [];
        this.interval = null;
        
        // DOM elements
        this.minutesDisplay = document.getElementById('minutes');
        this.secondsDisplay = document.getElementById('seconds');
        this.millisecondsDisplay = document.getElementById('milliseconds');
        this.startBtn = document.getElementById('startBtn');
        this.pauseBtn = document.getElementById('pauseBtn');
        this.resetBtn = document.getElementById('resetBtn');
        this.lapBtn = document.getElementById('lapBtn');
        this.lapsList = document.getElementById('lapsList');
        
        this.initializeEventListeners();
        this.updateDisplay();
    }
    
    initializeEventListeners() {
        this.startBtn.addEventListener('click', () => this.start());
        this.pauseBtn.addEventListener('click', () => this.pause());
        this.resetBtn.addEventListener('click', () => this.reset());
        this.lapBtn.addEventListener('click', () => this.recordLap());
    }
    
    start() {
        if (!this.isRunning) {
            this.isRunning = true;
            this.startTime = Date.now() - this.elapsedTime;
            this.interval = setInterval(() => this.updateTime(), 10);
            
            // Update button states
            this.startBtn.disabled = true;
            this.pauseBtn.disabled = false;
            this.lapBtn.disabled = false;
        }
    }
    
    pause() {
        if (this.isRunning) {
            this.isRunning = false;
            clearInterval(this.interval);
            this.elapsedTime = Date.now() - this.startTime;
            
            // Update button states
            this.startBtn.disabled = false;
            this.pauseBtn.disabled = true;
            this.lapBtn.disabled = true;
        }
    }
    
    reset() {
        this.pause();
        this.elapsedTime = 0;
        this.laps = [];
        this.updateDisplay();
        this.updateLapsDisplay();
        
        // Reset button states
        this.startBtn.disabled = false;
        this.pauseBtn.disabled = true;
        this.lapBtn.disabled = true;
    }
    
    recordLap() {
        if (this.isRunning) {
            const currentTime = this.getCurrentTime();
            const lapData = {
                number: this.laps.length + 1,
                time: currentTime,
                totalTime: this.elapsedTime
            };
            
            // Calculate difference from previous lap
            if (this.laps.length > 0) {
                const previousLap = this.laps[this.laps.length - 1];
                const difference = currentTime - previousLap.time;
                lapData.difference = difference;
            }
            
            this.laps.push(lapData);
            this.updateLapsDisplay();
        }
    }
    
    updateTime() {
        this.elapsedTime = Date.now() - this.startTime;
        this.updateDisplay();
    }
    
    getCurrentTime() {
        return this.elapsedTime;
    }
    
    updateDisplay() {
        const time = this.elapsedTime;
        const minutes = Math.floor(time / 60000);
        const seconds = Math.floor((time % 60000) / 1000);
        const milliseconds = Math.floor((time % 1000) / 10);
        
        this.minutesDisplay.textContent = minutes.toString().padStart(2, '0');
        this.secondsDisplay.textContent = seconds.toString().padStart(2, '0');
        this.millisecondsDisplay.textContent = milliseconds.toString().padStart(2, '0');
    }
    
    updateLapsDisplay() {
        this.lapsList.innerHTML = '';
        
        if (this.laps.length === 0) {
            this.lapsList.innerHTML = '<p style="text-align: center; color: #718096; font-style: italic;">No lap times recorded yet</p>';
            return;
        }
        
        this.laps.forEach((lap, index) => {
            const lapElement = document.createElement('div');
            lapElement.className = 'lap-item';
            
            const lapNumber = document.createElement('span');
            lapNumber.className = 'lap-number';
            lapNumber.textContent = `#${lap.number}`;
            
            const lapTime = document.createElement('span');
            lapTime.className = 'lap-time';
            lapTime.textContent = this.formatTime(lap.time);
            
            const lapDifference = document.createElement('span');
            lapDifference.className = 'lap-difference';
            
            if (lap.difference !== undefined) {
                const isFaster = lap.difference < 0;
                lapDifference.textContent = `${isFaster ? '-' : '+'}${this.formatTime(Math.abs(lap.difference))}`;
                lapDifference.classList.add(isFaster ? 'faster' : 'slower');
            } else {
                lapDifference.textContent = '--:--:--';
            }
            
            lapElement.appendChild(lapNumber);
            lapElement.appendChild(lapTime);
            lapElement.appendChild(lapDifference);
            
            this.lapsList.appendChild(lapElement);
        });
    }
    
    formatTime(time) {
        const minutes = Math.floor(time / 60000);
        const seconds = Math.floor((time % 60000) / 1000);
        const milliseconds = Math.floor((time % 1000) / 10);
        
        return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}:${milliseconds.toString().padStart(2, '0')}`;
    }
}

// Initialize the stopwatch when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new Stopwatch();
});

// Add keyboard shortcuts
document.addEventListener('keydown', (event) => {
    switch(event.code) {
        case 'Space':
            event.preventDefault();
            const startBtn = document.getElementById('startBtn');
            const pauseBtn = document.getElementById('pauseBtn');
            
            if (!startBtn.disabled) {
                startBtn.click();
            } else if (!pauseBtn.disabled) {
                pauseBtn.click();
            }
            break;
        case 'KeyL':
            const lapBtn = document.getElementById('lapBtn');
            if (!lapBtn.disabled) {
                lapBtn.click();
            }
            break;
        case 'KeyR':
            const resetBtn = document.getElementById('resetBtn');
            resetBtn.click();
            break;
    }
}); 