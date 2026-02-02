// Timer State
let timerSeconds = 0;
let isRunning = false;
let intervalId: ReturnType<typeof setInterval> | null = null;

// Timer starten
export function startTimer() {
    if (isRunning) return;
    
    isRunning = true;
    intervalId = setInterval(() => {
        timerSeconds++;
    }, 1000);
}

// Timer pausieren
export function pauseTimer() {
    if (!isRunning) return;
    
    isRunning = false;
    if (intervalId) {
        clearInterval(intervalId);
        intervalId = null;
    }
}

// Zeit hinzufügen (in Sekunden)
export function addTime(seconds: number) {
    timerSeconds += seconds;
}

// Timer zurücksetzen
export function resetTimer() {
    pauseTimer();
    timerSeconds = 0;
}

// Aktuellen Stand abrufen
export function getTimerState() {
    return {
        seconds: timerSeconds,
        isRunning
    };
}
