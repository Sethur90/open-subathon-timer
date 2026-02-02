import { env } from '$env/dynamic/private';

interface Config {
    // Server
    nodeEnv: string;
    port: number;

    //Twitch
    twitch: {
        clientId: string;
        clientSecret: string;
        redirectUri: string;
    };

    // Timer Defaults
    timer: {
        defaultMinutes: number;
        maxMinutes: number;
    };

    // Database
    database: {
        path: string;
    };
}

function loadConfig(): Config {
    return {
        nodeEnv: env.NODE_ENV || 'development',
        port: parseInt(env.PORT || '3000', 10),

        twitch: {
            clientId: env.TWITCH_CLIENT_ID || '',
            clientSecret: env.TWITCH_CLIENT_SECRET || '',
            redirectUri: env.TWITCH_REDIRECT_URI || 'http://localhost:3000/auth/callback'
        },

        timer: {
            defaultMinutes: parseInt(env.TIMER_DEFAULT_MINUTES || '60', 10),
            maxMinutes: parseInt(env.TIMER_MAX_MINUTES || '1440', 10) // 24h
        },

        database: {
            path: env.DATABASE_PATH || './data/subathon.db'
        }
    };
}

export const config = loadConfig();