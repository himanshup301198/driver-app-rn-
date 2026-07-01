import React, {memo} from 'react';
import {ActivityIndicator, Modal, StyleSheet, View} from 'react-native';
import {colors} from '../../theme/index';

interface ScreenLoaderProps {
  visible: boolean;
}

function ScreenLoaderBase({visible}: ScreenLoaderProps) {
  if (!visible) {
    return null;
  }

  return (
    <Modal transparent visible={visible} animationType="fade" statusBarTranslucent>
      <View style={styles.overlay}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: colors.overlay,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export const ScreenLoader = memo(ScreenLoaderBase);
