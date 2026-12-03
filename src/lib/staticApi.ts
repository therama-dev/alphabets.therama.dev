// Read-only access to public reference data on https://apps-api.therama.dev.

const APPS_API_URL = (
    (import.meta.env.VITE_APPS_API_URL as string | undefined) ?? 'https://apps-api.therama.dev'
).replace(/\/$/, '');

const TABLE_ENDPOINTS: Record<string, string> = {
    app_settings: '/v1/app-settings',
    letter_words: '/v1/letter-words',
    image_sources: '/v1/image-sources',
    voice_settings: '/v1/voice-settings',
};

export async function selectStatic<T>(table: string, query: string): Promise<T[]> {
    const path = TABLE_ENDPOINTS[table];
    if (!path) {
        throw new Error(`Unknown static table: ${table}`);
    }
    const params = new URLSearchParams();
    const langMatch = query.match(/language=eq\.([^&]+)/);
    if (langMatch) {
        params.set('language', langMatch[1]);
    }
    const qs = params.toString();
    const url = `${APPS_API_URL}${path}${qs ? `?${qs}` : ''}`;
    const response = await fetch(url);
    if (!response.ok) {
        throw new Error(`API responded with status ${response.status} (${table})`);
    }
    return response.json();
}
