

import React, {useState} from 'react';

import {View, Text, StyleSheet} from 'react-native';

function StressCheckInScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Daily Stress Check-in
      </Text>

      <Text style={styles.subtitle}>
        How stressed are you feeling today?
      </Text>

      <Text style={styles.description}>
        Rate your perceived stress from 0 to 10.
        This check-in is completely optional.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F5FC',
    padding: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 27,
    fontWeight: 'bold',
    color: '#7355A6',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 18,
    color: '#333333',
    textAlign: 'center',
    marginTop: 20,
  },
  description: {
    fontSize: 14,
    color: '#777777',
    textAlign: 'center',
    marginTop: 12,
    lineHeight: 22,
  },
});

export default StressCheckInScreen;
