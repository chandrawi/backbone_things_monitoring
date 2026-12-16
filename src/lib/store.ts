import { createSignal, createEffect, createRoot, lazy } from "solid-js";
import { AuthServer, ResourceServer } from "./definition";

/**
 * App Configuration
 */

export const LOCAL_FLAG = false;
export const DEFAULT_DASHBOARD = "default";
export const DEFAULT_MENU = "overview";
export const DefaultComponent = lazy(() => import("~/routes/dashboard/[name]/overview"));


/**
 * Cookie Functions
 */

const EXPIRE = 604800;
const COOKIE_ATTRS = 'Path=/; SameSite=Strict; Secure';

function readCookie(name: string): string | null {
  if (!document.cookie) {
    return null;
  }
  const encodedName = `${encodeURIComponent(name)}=`;
  for (const cookie of document.cookie.split(';')) {
    const trimmed = cookie.trim();
    if (!trimmed.startsWith(encodedName)) {
      continue;
    }
    return decodeURIComponent(trimmed.slice(encodedName.length));
  }
  return null;
}

function readAllCookies(namePrefix: string): Record<string, string> {
  const tokens: Record<string, string> = {};
  if (!document.cookie) {
    return tokens;
  }
  for (const cookie of document.cookie.split(';')) {
    const separatorIndex = cookie.indexOf('=');
    if (separatorIndex < 0) {
      continue;
    }
    const rawName = cookie.slice(0, separatorIndex).trim();
    const name = decodeURIComponent(rawName);
    if (!name.startsWith(namePrefix)) {
      continue;
    }
    const uuid = name.slice(namePrefix.length);
    const token = decodeURIComponent(cookie.slice(separatorIndex + 1).trim());
    if (token !== null) {
      tokens[uuid] = token;
    }
  }
  return tokens;
}

function createCookie(name: string, value: string | null, seconds: number = EXPIRE): void {
  if (value == null) {
    return;
  }
  let cookie = `${encodeURIComponent(name)}=${encodeURIComponent(value)}; ${COOKIE_ATTRS}`;
  if (seconds !== undefined && Number.isFinite(seconds)) {
    cookie += `; Max-Age=${Math.floor(seconds)}`;
  }
  document.cookie = cookie;
}

function deleteCookie(name: string): void {
  document.cookie = `${encodeURIComponent(name)}=; Max-Age=0; ${COOKIE_ATTRS}`;
}

function deleteAllCookies(namePrefix: string): void {
  if (!document.cookie) {
    return;
  }
  for (const cookie of document.cookie.split(';')) {
    const separatorIndex = cookie.indexOf('=');
    if (separatorIndex < 0) {
      continue;
    }
    const rawName = cookie.slice(0, separatorIndex).trim();
    const decodedName = decodeURIComponent(rawName);
    if (decodedName.startsWith(namePrefix)) {
      deleteCookie(decodedName);
    }
  }
}


/**
 * Page Settings
 */

export const langs = [
  { name: "ID", icon: "/icon/flag/fi-id.svg" }, 
  { name: "EN", icon: "/icon/flag/fi-gb.svg" }
];

export const [lang, setLang] = createRoot(() => {
  const cookieLang = readCookie("lang");
  const initialLang = cookieLang ? cookieLang : "ID";
  const [lang, setLang] = createSignal(initialLang);
  createEffect(() => {
    createCookie("lang", lang());
  });
  return [lang, setLang];
});

export const [darkTheme, setDarkTheme] = createRoot(() => {
  const systemTheme = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  const cookieTheme = readCookie("darkTheme");
  const initialTheme = cookieTheme ? cookieTheme === "1": systemTheme;
  const [darkTheme, setDarkTheme] = createSignal(initialTheme);
  createEffect(() => {
    const theme = darkTheme() ? "1" : "0";
    createCookie("darkTheme", theme);
  });
  return [darkTheme, setDarkTheme];
});


/**
 * Session Handler
 */

export const [session, setSession] = createRoot(() => {
  // Initialize session signal with user id cookie
  const cookieUser = readCookie("user_id");
  const [session, setSession] = createSignal({
    user: cookieUser,
    valid: cookieUser != null
  });
  // Create user_id cookie when user id is changed or delete user_id cookie when user id is set to null
  createEffect(() => {
    if (session().user != null) {
      createCookie("user_id", session().user);
    } else {
      deleteCookie("user_id");
    }
  });
  return [session, setSession];
});

export const [authServer, setAuthAdress, setAuthToken, clearAuthToken] = createRoot(() => {
  // Initialize address signal and token signal with auth token cookie
  const cookieToken = readCookie("auth_token") ?? "";
  const [authAdress, setAuthAdress] = createSignal("");
  const [token, setToken] = createSignal(cookieToken);
  // Define authServer function that will be used to access bbthings Auth API
  const authServer = (): AuthServer => { return {
    address: authAdress(),
    auth_token: token()
  }};
  // Define functions to set and clear auth token signal and cookies
  const setAuthToken = (auth_token: string): void => {
    setToken(auth_token);
    createCookie("auth_token", auth_token);
  };
  const clearAuthToken = (): void => {
    setToken("");
    deleteCookie("auth_token");
  };
  return [authServer, setAuthAdress, setAuthToken, clearAuthToken];
});

export const [resourceServer, setResourceAdress, setResourceToken, clearResourceToken] = createRoot(() => {
  // Initialize address signal and token signals with access and refresh token cookies
  const cookieAccess = readAllCookies("access_token_");
  const cookieRefresh = readAllCookies("refresh_token_");
  const [resourceAdress, setResourceAdress] = createSignal("");
  const [accessToken, setAccessToken] = createSignal<Record<string, string>>(cookieAccess);
  const [refreshToken, setRefreshToken] = createSignal<Record<string, string>>(cookieRefresh);
  // Define resourceServer function that will be used to access bbthings Resource API
  const resourceServer = (api_id: string): ResourceServer => { return {
    address: resourceAdress(),
    access_token: accessToken()[api_id] ?? "",
    refresh_token: refreshToken()[api_id] ?? ""
  }};
  // Define functions to set and clear access and refresh token signals and cookies
  const setResourceToken = (api_id: string, access_token: string, refresh_token: string): void => {
    const access_tokens = accessToken();
    const refresh_tokens = refreshToken();
    access_tokens[api_id] = access_token;
    refresh_tokens[api_id] = refresh_token;
    setAccessToken(access_tokens);
    setRefreshToken(refresh_tokens);
    for (const api_id in access_tokens) {
      createCookie("access_token_" + api_id, access_tokens[api_id]);
    }
    for (const api_id in refresh_tokens) {
      createCookie("refresh_token_" + api_id, refresh_tokens[api_id]);
    }
  };
  const clearResourceToken = (): void => {
    setAccessToken({});
    setRefreshToken({});
    deleteAllCookies("access_token_");
    deleteAllCookies("refresh_token_");
  };
  return [resourceServer, setResourceAdress, setResourceToken, clearResourceToken];
});
