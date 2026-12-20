/* ========================================
   CONTACT API RATE LIMITING
======================================== */
interface RateLimitEntry {
    count: number;
    resetAt: number;
}

export interface RateLimitResult {
    success: boolean;
    remaining: number;
    retryAfter: number;
}

const rateLimitStore = new Map<string, RateLimitEntry>();

const RATE_LIMIT_CONFIG = {
    ipLimit: 5,
    ipWindow: 10 * 60 * 1000,
    globalLimit: 50,
    globalWindow: 60 * 60 * 1000,
    maxEntries: 5000,
} as const;

function removeExpiredEntries(now: number): void {
    for (const [key, entry] of rateLimitStore) {
        if (entry.resetAt <= now) {
            rateLimitStore.delete(key);
        }
    }
}

function checkLimit(
    key: string,
    limit: number,
    window: number,
    now: number
): RateLimitResult {
    let entry = rateLimitStore.get(key);

    if (!entry || entry.resetAt <= now) {
        if (
            !entry &&
            rateLimitStore.size >= RATE_LIMIT_CONFIG.maxEntries
        ) {
            return {
                success: false,
                remaining: 0,
                retryAfter: Math.ceil(window / 1000),
            };
        }

        entry = {
            count: 0,
            resetAt: now + window,
        };

        rateLimitStore.set(key, entry);
    }

    if (entry.count >= limit) {
        return {
            success: false,
            remaining: 0,
            retryAfter: Math.max(
                1,
                Math.ceil((entry.resetAt - now) / 1000)
            ),
        };
    }

    entry.count += 1;

    return {
        success: true,
        remaining: Math.max(0, limit - entry.count),
        retryAfter: 0,
    };
}

export function checkContactRateLimit(
    identifier: string
): RateLimitResult {
    const now = Date.now();

    removeExpiredEntries(now);

    const ipResult = checkLimit(
        `contact:ip:${identifier}`,
        RATE_LIMIT_CONFIG.ipLimit,
        RATE_LIMIT_CONFIG.ipWindow,
        now
    );

    if (!ipResult.success) {
        return ipResult;
    }

    const globalResult = checkLimit(
        "contact:global",
        RATE_LIMIT_CONFIG.globalLimit,
        RATE_LIMIT_CONFIG.globalWindow,
        now
    );

    if (!globalResult.success) {
        return globalResult;
    }

    return {
        success: true,
        remaining: Math.min(
            ipResult.remaining,
            globalResult.remaining
        ),
        retryAfter: 0,
    };
}