import React, {memo} from 'react';
import {ActivityIndicator, Pressable, StyleSheet, Text, View} from 'react-native';
import {colors, typography} from '../../theme/index';
import {LanguageCode} from '../../types/language';

interface LanguageToggleProps {
  value: LanguageCode;
  loading: boolean;
  onToggle: () => void;
}

const ACTIVE_COLOR = '#0000FF';

const OPTION_WIDTH = 32;
const OPTION_HEIGHT = 28;
const OPTION_RADIUS = OPTION_HEIGHT / 2; // = 14, exact pill radius

const CONTAINER_PADDING = 4;
const CONTAINER_HEIGHT = OPTION_HEIGHT + CONTAINER_PADDING * 2; // = 36
const CONTAINER_RADIUS = CONTAINER_HEIGHT / 2; // = 18, exact pill radius

function LanguageToggleBase({value, loading, onToggle}: LanguageToggleProps) {
  const isEnglishActive = value === 'english';
  const isHindiActive = value === 'hindi';

  return (
    <Pressable
      onPress={onToggle}
      disabled={loading}
      accessibilityRole="switch"
      accessibilityState={{checked: isHindiActive}}
      style={styles.container}>
      <View style={[styles.option, isEnglishActive && styles.activeOption]}>
        {isEnglishActive && loading ? (
          <ActivityIndicator size="small" color={colors.white} />
        ) : (
          <Text style={[styles.text, isEnglishActive && styles.activeText]}>EN</Text>
        )}
      </View>
      <View style={[styles.option, isHindiActive && styles.activeOption]}>
        {isHindiActive && loading ? (
          <ActivityIndicator size="small" color={colors.white} />
        ) : (
          <Text style={[styles.text, isHindiActive && styles.activeText]}>हिं</Text>
        )}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    height: CONTAINER_HEIGHT,
    backgroundColor: colors.border,
    borderRadius: CONTAINER_RADIUS,
    paddingHorizontal: CONTAINER_PADDING,
    alignItems: 'center',
    overflow: 'hidden',
  },
  option: {
    width: OPTION_WIDTH,
    height: OPTION_HEIGHT,
    borderRadius: OPTION_RADIUS,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  activeOption: {
    backgroundColor: ACTIVE_COLOR,
  },
  text: {
    ...typography.caption,
    fontSize: 11,
    fontWeight: '700',
    color: colors.textSecondary,
  },
  activeText: {
    color: colors.white,
  },
});

export const LanguageToggle = memo(LanguageToggleBase);
