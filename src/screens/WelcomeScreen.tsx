
import React from 'react';
import {View, Text, StyleSheet, TouchableOpacity} from 'react-native';

type WelcomeScreenProps = {
  onGetStarted: () => void;
};

function WelcomeScreen({onGetStarted}: WelcomeScreenProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Sanjeevni Setu</Text>

      <Text style={styles.subtitle}>
        Your Menstrual Health & Stress Wellness Companion
      </Text>

      <TouchableOpacity
        style={styles.button}
        onPress={onGetStarted}>
        <Text style={styles.buttonText}>Get Started</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F8F5FC',
    padding: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#7355A6',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#555555',
    textAlign: 'center',
    marginTop: 15,
  },
  button: {
    backgroundColor: '#7355A6',
    paddingVertical: 15,
    paddingHorizontal: 35,
    borderRadius: 12,
    marginTop: 35,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default WelcomeScreen;
