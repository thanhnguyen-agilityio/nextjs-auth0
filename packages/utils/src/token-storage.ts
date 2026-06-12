export interface AuthTokens {
  access_token: string;
  refresh_token: string;
}

let _accessToken: string | null = null;
let _isLoggingOut = false;

export const setTokens = (tokens: AuthTokens): void => {
  _accessToken = tokens.access_token;
  _isLoggingOut = false;
};

export const setAccessToken = (token: string): void => {
  _accessToken = token;
  _isLoggingOut = false;
};

export const getAccessToken = (): string | null => _accessToken;

export const clearTokens = (): void => {
  _accessToken = null;
};

export const setLoggingOut = (): void => {
  _isLoggingOut = true;
};

export const isLoggingOut = (): boolean => _isLoggingOut;
