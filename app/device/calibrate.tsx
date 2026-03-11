import { StyleSheet } from 'react-native';
import { Text, View } from '@/components/Themed';

export default function CalibrateScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>⚖️ Calibrate</Text>
      <Text style={styles.subtitle}>Load cell calibration wizard will appear here</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    opacity: 0.6,
  },
});
