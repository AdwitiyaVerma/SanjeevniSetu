
import React from 'react';


import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';

type HomeScreenProps = {
  onStressCheckIn: () => void;
};

function HomeScreen({onStressCheckIn}: HomeScreenProps) {

  return (
    
<ScrollView contentContainerStyle={styles.container}>

      
<Text style={styles.title}>
  Sanjeevni Setu
</Text>

<Text style={styles.subtitle}>
  Your Personal Wellness Dashboard
</Text>

<View style={styles.cycleCard}>
  <Text style={styles.cardTitle}>
    Menstrual Cycle
  </Text>

  <Text style={styles.cardValue}>
    Day 12
  </Text>

  <Text style={styles.cardDescription}>
    Current cycle day (sample data)
  </Text>
</View>

<View style={styles.stressCard}>
  <Text style={styles.cardTitle}>
    Stress Monitoring
  </Text>

  <Text style={styles.cardValue}>
    6/10
  </Text>

  <Text style={styles.cardDescription}>
    Reported Stress (sample data)
  </Text>

<TouchableOpacity
  style={styles.checkInButton}
  
onPress={onStressCheckIn}
>
  <Text style={styles.checkInButtonText}>
    Log My Stress
  </Text>
</TouchableOpacity>

<View style={styles.divider} />

<Text style={styles.cardTitle}>
  ML-Estimated Stress
</Text>

<Text style={styles.cardValue}>
  5.8/10
</Text>

<Text style={styles.cardDescription}>
  AI Prediction (sample data)
</Text>

</View>

<View style={styles.insightsCard}>
  <Text style={styles.cardTitle}>
    Wellness Insights
  </Text>

  <Text style={styles.insightText}>
    Your menstrual cycle and stress patterns
    will be analyzed here to provide
    personalized wellness insights.
  </Text>

  <Text style={styles.insightNote}>
    AI insights will be available after
    sufficient health data is collected.
  </Text>
</View>


      
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    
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

cycleCard: {
  backgroundColor: '#FFFFFF',
  width: '100%',
  padding: 22,
  borderRadius: 16,
  marginTop: 30,
  elevation: 3,
},
cardTitle: {
  fontSize: 18,
  fontWeight: 'bold',
  color: '#7355A6',
},
cardValue: {
  fontSize: 30,
  fontWeight: 'bold',
  color: '#333333',
  marginTop: 12,
},
cardDescription: {
  fontSize: 14,
  color: '#777777',
  marginTop: 5,
},

stressCard: {
  backgroundColor: '#FFFFFF',
  width: '100%',
  padding: 22,
  borderRadius: 16,
  marginTop: 16,
  elevation: 3,
},

divider: {
  height: 1,
  backgroundColor: '#E8E1F0',
  marginVertical: 20,
},

insightsCard: {
  backgroundColor: '#FFFFFF',
  width: '100%',
  padding: 22,
  borderRadius: 16,
  marginTop: 16,
  marginBottom: 25,
  elevation: 3,
},
insightText: {
  fontSize: 15,
  color: '#444444',
  marginTop: 12,
  lineHeight: 23,
},
insightNote: {
  fontSize: 13,
  color: '#777777',
  marginTop: 12,
  fontStyle: 'italic',
},

checkInButton: {
  backgroundColor: '#7355A6',
  paddingVertical: 13,
  paddingHorizontal: 20,
  borderRadius: 10,
  marginTop: 15,
  alignItems: 'center',
},
checkInButtonText: {
  color: '#FFFFFF',
  fontSize: 15,
  fontWeight: 'bold',
},



});

export default HomeScreen;
