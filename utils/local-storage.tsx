export function getLocalStorage(key: string): any {
  let data: any = null;
  try {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem(key);
      if (stored) {
        data = JSON.parse(stored);
      }
    }
  } catch {
    // If stored data is not a stringified JSON this might fail,
    // that's why we catch the error
  }
  return data;
}

export function setLocalStorage(key: string, data: any): void {
  try {
    if (typeof window !== "undefined") {
      localStorage.setItem(key, JSON.stringify(data));
    }
  } catch {
    /* empty */
  }
}

export function removeLocalStorage(key: string): void {
  try {
    if (typeof window !== "undefined") {
      localStorage.removeItem(key);
    }
  } catch {
    // If stored data is not a stringified JSON this might fail,
    // that's why we catch the error
  }
}

export function clearLocalStorage(): void {
  try {
    if (typeof window !== "undefined") {
      localStorage.clear();
    }
  } catch {
    /* empty */
  }
}

// KeepLoggedIn functionality
const KEEP_LOGGED_IN_KEY = "keepLoggedIn";

export function setKeepLoggedIn(value: boolean): void {
  setLocalStorage(KEEP_LOGGED_IN_KEY, value);
}

export function getKeepLoggedIn(): boolean {
  const value = getLocalStorage(KEEP_LOGGED_IN_KEY);
  return value === true;
}

export function removeKeepLoggedIn(): void {
  removeLocalStorage(KEEP_LOGGED_IN_KEY);
}

// Conditional token storage based on keepLoggedIn
export function setAuthToken(
  key: string,
  value: string,
  keepLoggedIn: boolean,
): void {
  if (keepLoggedIn) {
    setLocalStorage(key, value);
  } else {
    try {
      if (typeof window !== "undefined") {
        sessionStorage.setItem(key, JSON.stringify(value));
      }
    } catch {
      /* empty */
    }
  }
}

export function getAuthToken(key: string): string | null {
  // First check if keepLoggedIn is enabled
  const keepLoggedIn = getKeepLoggedIn();
  
  if (keepLoggedIn) {
    return getLocalStorage(key);
  } else {
    try {
      if (typeof window !== "undefined") {
        const stored = sessionStorage.getItem(key);
        if (stored) {
          return JSON.parse(stored);
        }
      }
    } catch {
      /* empty */
    }
  }
  return null;
}

export function removeAuthToken(key: string): void {
  // Remove from both storages to be safe
  removeLocalStorage(key);
  try {
    if (typeof window !== "undefined") {
      sessionStorage.removeItem(key);
    }
  } catch {
    /* empty */
  }
}
