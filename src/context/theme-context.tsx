import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';

export type ThemeId = 'brown-light' | 'brown-dark' | 'blue-light' | 'blue-dark';

export type ThemePalette = {
  bg: string;
  surface: string;
  primary: string;
  text: string;
  border: string;
};

export const themePalettes: Record<ThemeId, ThemePalette> = {
  'brown-light': {
    bg: '#F7F2EC',
    surface: '#FFFDF9',
    primary: '#6B3E26',
    text: '#241914',
    border: '#E3D7C8',
  },
  'brown-dark': {
    bg: '#16110E',
    surface: '#221A15',
    primary: '#C88A5B',
    text: '#F5ECE4',
    border: '#3A2D24',
  },
  'blue-light': {
    bg: '#F1F5F9',
    surface: '#FFFFFF',
    primary: '#1D4ED8',
    text: '#0F172A',
    border: '#CBD5E1',
  },
  'blue-dark': {
    bg: '#0B1220',
    surface: '#131E33',
    primary: '#60A5FA',
    text: '#E6EEF8',
    border: '#24344D',
  },
};

const THEME_STORAGE_KEY = '@silk-road-kitchen/theme';

function isThemeId(value: string | null): value is ThemeId {
  return value === 'brown-light' || value === 'brown-dark' || value === 'blue-light' || value === 'blue-dark';
}

type ThemeContextValue = {
  themeId: ThemeId;
  theme: ThemePalette;
  isThemeReady: boolean;
  themeSaveError: string;
  setThemeId: (themeId: ThemeId) => void;
  retrySaveTheme: () => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [themeId, setThemeIdState] = useState<ThemeId>('brown-light');
  const [isThemeReady, setIsThemeReady] = useState(false);
  const [themeSaveError, setThemeSaveError] = useState('');
  const hasGuestSelection = useRef(false);
  const saveRequestId = useRef(0);

  useEffect(() => {
    let isMounted = true;

    async function loadSavedTheme() {
      try {
        const savedTheme = await AsyncStorage.getItem(THEME_STORAGE_KEY);
        if (isMounted && !hasGuestSelection.current && isThemeId(savedTheme)) {
          setThemeIdState(savedTheme);
        }
      } catch {
        // Start with the default palette when local theme storage is unavailable.
      } finally {
        if (isMounted) setIsThemeReady(true);
      }
    }

    void loadSavedTheme();
    return () => {
      isMounted = false;
    };
  }, []);

  const saveTheme = useCallback(async (nextThemeId: ThemeId) => {
    const requestId = ++saveRequestId.current;
    try {
      await AsyncStorage.setItem(THEME_STORAGE_KEY, nextThemeId);
      if (requestId === saveRequestId.current) setThemeSaveError('');
    } catch {
      if (requestId === saveRequestId.current) {
        setThemeSaveError('Theme could not be saved. Retry to keep it after restarting the app.');
      }
    }
  }, []);

  const setThemeId = useCallback((nextThemeId: ThemeId) => {
    hasGuestSelection.current = true;
    setThemeIdState(nextThemeId);
    setThemeSaveError('');
    void saveTheme(nextThemeId);
  }, [saveTheme]);

  const retrySaveTheme = useCallback(() => {
    void saveTheme(themeId);
  }, [saveTheme, themeId]);

  return (
    <ThemeContext.Provider
      value={{
        themeId,
        theme: themePalettes[themeId],
        isThemeReady,
        themeSaveError,
        setThemeId,
        retrySaveTheme,
      }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useTheme must be used inside ThemeProvider.');
  return context;
}

export function getOnPrimaryColor(themeId: ThemeId) {
  const palette = themePalettes[themeId];
  return themeId.endsWith('-dark') ? palette.bg : palette.surface;
}

export function getPlaceholderTextColor(themeId: ThemeId) {
  const hexColor = themePalettes[themeId].text.slice(1);
  const red = Number.parseInt(hexColor.slice(0, 2), 16);
  const green = Number.parseInt(hexColor.slice(2, 4), 16);
  const blue = Number.parseInt(hexColor.slice(4, 6), 16);
  return `rgba(${red}, ${green}, ${blue}, 0.68)`;
}
