import { useMemo } from 'react';
import { StyleSheet, type StyleProp, type TextStyle, type ViewStyle } from 'react-native';

import { getOnPrimaryColor, useTheme, type ThemePalette } from '@/context/theme-context';

const textColors = new Set([
  '#28231D',
  '#40392F',
  '#5B5247',
  '#756B5D',
  '#3C342A',
]);
const mutedTextColors = new Set(['#5B5247', '#756B5D']);
const primaryColors = new Set([
  '#67351F',
  '#7A3E25',
  '#87643A',
  '#2D5C39',
  '#A3352B',
  '#8A241D',
  '#9B3026',
]);
const surfaceColors = new Set(['#FFFFFF', '#E9E1D4', '#F0E8DB', '#E7F1E8', '#FCE8E6']);

function themedStyle(
  styleName: string,
  sourceStyle: ViewStyle | TextStyle,
  theme: ThemePalette,
  themeId: ReturnType<typeof useTheme>['themeId'],
) {
  const nextStyle: Record<string, unknown> = { ...sourceStyle };
  const colorProperties = ['color', 'backgroundColor', 'borderColor', 'borderTopColor', 'borderBottomColor'] as const;
  let shouldMuteText = false;

  for (const property of colorProperties) {
    const value = nextStyle[property];
    if (typeof value !== 'string') continue;

    if (property === 'color' && textColors.has(value)) {
      nextStyle.color = theme.text;
      shouldMuteText = mutedTextColors.has(value);
    } else if (property === 'color' && value === '#FFFFFF') {
      nextStyle.color = getOnPrimaryColor(themeId);
    } else if (styleName === 'disabledButton' && property === 'backgroundColor') {
      nextStyle[property] = theme.primary;
    } else if (styleName === 'quantityButtonDisabled' && property === 'backgroundColor') {
      nextStyle[property] = theme.surface;
    } else if (primaryColors.has(value)) {
      nextStyle[property] = theme.primary;
    } else if (surfaceColors.has(value)) {
      nextStyle[property] = theme.surface;
    } else if (value === '#FBF8F2') {
      nextStyle[property] = theme.bg;
    } else if (value === '#E4DDD2' || value === '#BFB4A5' || value === '#A88E71') {
      nextStyle[property] = theme.border;
    }
  }

  if (shouldMuteText && typeof nextStyle.opacity !== 'number') nextStyle.opacity = 0.76;
  if (styleName === 'disabledButton' && typeof nextStyle.opacity !== 'number') {
    nextStyle.opacity = 0.7;
  }
  return nextStyle as ViewStyle & TextStyle;
}

export function useThemedStyles<T extends Record<string, unknown>>(baseStyles: T): T {
  const { theme, themeId } = useTheme();

  return useMemo(() => {
    const nextStyles: Record<string, ViewStyle | TextStyle> = {};
    for (const [styleName, sourceStyle] of Object.entries(baseStyles)) {
      const flattened = StyleSheet.flatten(sourceStyle as StyleProp<ViewStyle | TextStyle>);
      nextStyles[styleName] = flattened
        ? themedStyle(styleName, flattened, theme, themeId)
        : {};
    }
    return StyleSheet.create(nextStyles) as T;
  }, [baseStyles, theme, themeId]);
}
