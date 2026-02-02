<script>
    let timerSeconds = 3600  // 1 Stunde in Sekunden
    let isRunning = false
    let interval = null
    
    function formatTime(totalSeconds) {
        const hours = Math.floor(totalSeconds / 3600)
        const minutes = Math.floor((totalSeconds % 3600) / 60)
        const seconds = totalSeconds % 60
        
        return [hours, minutes, seconds]
            .map(n => n.toString().padStart(2, '0'))
            .join(':')
    }
    
    function startTimer() {
        if (isRunning) return
        isRunning = true
        interval = setInterval(() => {
            if (timerSeconds > 0) {
                timerSeconds--
            } else {
                stopTimer()
            }
        }, 1000)
    }
    
    function stopTimer() {
        isRunning = false
        if (interval) {
            clearInterval(interval)
            interval = null
        }
    }
    
    function resetTimer() {
        stopTimer()
        timerSeconds = 3600
    }
    
    function addTime(seconds) {
        timerSeconds += seconds
    }
</script>

<main>
    <h1>🎮 Open Subathon Timer</h1>
    
    <div class="timer-display">
        {formatTime(timerSeconds)}
    </div>
    
    <div class="controls">
        {#if isRunning}
            <button class="btn btn-stop" on:click={stopTimer}>
                ⏸️ Pause
            </button>
        {:else}
            <button class="btn btn-start" on:click={startTimer}>
                ▶️ Start
            </button>
        {/if}
        
        <button class="btn btn-reset" on:click={resetTimer}>
            🔄 Reset
        </button>
    </div>
    
    <div class="add-time">
        <h3>Zeit hinzufügen</h3>
        <button class="btn btn-add" on:click={() => addTime(60)}>+1 Min</button>
        <button class="btn btn-add" on:click={() => addTime(300)}>+5 Min</button>
        <button class="btn btn-add" on:click={() => addTime(600)}>+10 Min</button>
    </div>
    
    <footer>
        <p>Open Source Subathon Timer - Made with ❤️</p>
    </footer>
</main>

<style>
    :global(body) {
        margin: 0;
        padding: 0;
        font-family: 'Segoe UI', system-ui, sans-serif;
        background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
        min-height: 100vh;
        color: white;
    }
    
    main {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        min-height: 100vh;
        padding: 2rem;
        box-sizing: border-box;
    }
    
    h1 {
        font-size: 2.5rem;
        margin-bottom: 2rem;
        text-shadow: 0 0 20px rgba(255, 255, 255, 0.3);
    }
    
    .timer-display {
        font-size: 8rem;
        font-weight: bold;
        font-family: 'Consolas', 'Monaco', monospace;
        background: linear-gradient(180deg, #00d9ff 0%, #0099ff 100%);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
        text-shadow: 0 0 60px rgba(0, 217, 255, 0.5);
        margin: 2rem 0;
    }
    
    .controls {
        display: flex;
        gap: 1rem;
        margin: 2rem 0;
    }
    
    .btn {
        padding: 1rem 2rem;
        font-size: 1.2rem;
        border: none;
        border-radius: 12px;
        cursor: pointer;
        transition: all 0.3s ease;
        font-weight: bold;
    }
    
    .btn:hover {
        transform: scale(1.05);
    }
    
    .btn-start {
        background: linear-gradient(135deg, #00c853 0%, #00e676 100%);
        color: white;
    }
    
    .btn-stop {
        background: linear-gradient(135deg, #ff5252 0%, #ff1744 100%);
        color: white;
    }
    
    .btn-reset {
        background: linear-gradient(135deg, #424242 0%, #616161 100%);
        color: white;
    }
    
    .btn-add {
        background: linear-gradient(135deg, #7c4dff 0%, #b388ff 100%);
        color: white;
        padding: 0.75rem 1.5rem;
        font-size: 1rem;
    }
    
    .add-time {
        margin-top: 2rem;
        text-align: center;
    }
    
    .add-time h3 {
        margin-bottom: 1rem;
        opacity: 0.8;
    }
    
    .add-time .btn {
        margin: 0.25rem;
    }
    
    footer {
        margin-top: 3rem;
        opacity: 0.5;
        font-size: 0.9rem;
    }
</style>
