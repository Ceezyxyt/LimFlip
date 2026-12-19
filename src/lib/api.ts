const configuredApiUrl = process.env.NEXT_PUBLIC_API_URL?.trim();
export const API_URL = (configuredApiUrl || (process.env.NODE_ENV === 'development' ? 'http://localhost:3001' : '')).replace(/\/$/, '');

export async function fetchApi(input: string, init: RequestInit = {}) {
  if (!API_URL) {
    throw new Error('Login service is not configured. Set NEXT_PUBLIC_API_URL to the deployed API URL.');
  }

  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), 10000);

  try {
    return await fetch(input, { ...init, signal: controller.signal });
  } catch (error) {
    if (controller.signal.aborted) {
      throw new Error('Login service did not respond. Check that the API is online and reachable.');
    }
    if (error instanceof TypeError) {
      throw new Error('Could not reach the login service. Check NEXT_PUBLIC_API_URL and confirm the API is running.');
    }
    throw error;
  } finally {
    window.clearTimeout(timeout);
  }
}
