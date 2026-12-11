const TOKEN_KEY = 'token';
const ADMIN_KEY = 'admin';

export interface StoredAdmin {
  id: number;
  username: string;
}

export const getToken = (): string | null => localStorage.getItem(TOKEN_KEY);

export const setToken = (token: string): void => {
  localStorage.setItem(TOKEN_KEY, token);
};

export const removeToken = (): void => {
  localStorage.removeItem(TOKEN_KEY);
};

export const getStoredAdmin = (): StoredAdmin | null => {
  const raw = localStorage.getItem(ADMIN_KEY);
  if (!raw) return null;

  try {
    return JSON.parse(raw) as StoredAdmin;
  } catch {
    return null;
  }
};

export const getStoredAdminUsername = (fallback = 'Admin'): string => {
  const admin = getStoredAdmin();
  return admin?.username || fallback;
};

export const setStoredAdmin = (admin: StoredAdmin): void => {
  localStorage.setItem(ADMIN_KEY, JSON.stringify(admin));
};

export const removeStoredAdmin = (): void => {
  localStorage.removeItem(ADMIN_KEY);
};

export const clearAuthStorage = (): void => {
  removeToken();
  removeStoredAdmin();
};
