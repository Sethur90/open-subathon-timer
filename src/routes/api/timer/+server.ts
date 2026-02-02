import { json } from '@sveltejs/kit';
import { getTimerState, startTimer, pauseTimer, addTime, resetTimer } from '$lib/server/timer';

// Timer-Status abrufen
export function GET() {
    return json(getTimerState());
}

// Timer steuern
export async function POST({ request }: { request: Request }) {
    const { action, seconds } = await request.json();

    switch (action) {
        case 'start':
            startTimer();
            break;
        case 'pause':
            pauseTimer();
            break;
        case 'add':
            addTime(seconds || 0);
            break;
        case 'reset':
            resetTimer();
            break;
    }

    return json(getTimerState());
    
}