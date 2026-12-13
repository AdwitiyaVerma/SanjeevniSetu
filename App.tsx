
import React, {useState} from 'react';

import {Calendar} from 'react-native-calendars';

import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  SafeAreaView,
} from 'react-native';

// Available screens in our application
type Screen = 'welcome' | 'home' | 'cycle' | 'stress' | 'insights';

// Reusable button component
type ButtonProps = {
  title: string;
  onPress: () => void;
};

function AppButton({title, onPress}: ButtonProps) {
  return (
    <TouchableOpacity
      style={styles.button}
      onPress={onPress}
      activeOpacity={0.8}>
      <Text style={styles.buttonText}>{title}</Text>
    </TouchableOpacity>
  );
}

// Reusable health information card
type CardProps = {
  title: string;
  children: React.ReactNode;
};

function HealthCard({title, children}: CardProps) {
  return (
    <View style={styles.card}>
      <Text style={styles.cardTitle}>{title}</Text>
      {children}
    </View>
  );
}

function App() {
  // Screen navigation
  const [screen, setScreen] = useState<Screen>('welcome');

  // Stress monitoring states
  const [stress, setStress] = useState(5);
  const [reportedStress, setReportedStress] =
    useState<number | null>(null);

  // Menstrual tracking states (demo)
  const [cycleDay, setCycleDay] = useState(12);

const [selectedDate, setSelectedDate] = useState('');

  const [periodLogged, setPeriodLogged] = useState(false);

  // Welcome Screen
  if (screen === 'welcome') {
    return (
      <SafeAreaView style={styles.welcome}>
        <StatusBar
          barStyle="dark-content"
          backgroundColor="#F8F5FC"
        />

        <Text style={styles.logo}>♡</Text>

        <Text style={styles.welcomeTitle}>
          Sanjeevni Setu
        </Text>

        <Text style={styles.subtitle}>
          Your Menstrual Health & Stress Wellness Companion
        </Text>

        <Text style={styles.welcomeDescription}>
          Understand your cycle. Monitor your stress.
          Take care of your wellbeing.
        </Text>

        <AppButton
          title="Get Started"
          onPress={() => setScreen('home')}
        />

        <Text style={styles.demoLabel}>
          Student Project Prototype
        </Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.app}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor="#F8F5FC"
      />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}>

        {/* Application Header */}
        <Text style={styles.header}>
          Sanjeevni Setu
        </Text>

        <Text style={styles.headerSubtitle}>
          Your Personal Wellness Companion
        </Text>

        {/* HOME DASHBOARD */}
        {screen === 'home' && (
          <>
            {/* Welcome Banner */}
            <View style={styles.welcomeBanner}>
              <Text style={styles.greeting}>
                Hello! 👋
              </Text>

              <Text style={styles.bannerTitle}>
                Your Wellness, Your Way
              </Text>

              <Text style={styles.bannerSubtitle}>
                Let's take care of your mind and body.
              </Text>
            </View>

            <Text style={styles.sectionTitle}>
              Today's Health Overview
            </Text>

            {/* Menstrual Cycle Overview */}
            <View style={styles.cycleOverview}>
              <Text style={styles.dashboardCardTitle}>
                🌸 Menstrual Cycle
              </Text>

              <Text style={styles.cycleDay}>
                Day {cycleDay}
              </Text>

              <Text style={styles.secondaryText}>
                Current cycle day
              </Text>

              <View style={styles.progressBackground}>
                <View
                  style={[
                    styles.progressFill,
                    {
                      width:
                        `${Math.min(
                          cycleDay / 28,
                          1,
                        ) * 100}%` as `${number}%`,
                    },
                  ]}
                />
              </View>

              <Text style={styles.demoText}>
                Illustrative 28-day cycle progress
              </Text>

              <AppButton
                title="View My Cycle"
                onPress={() => setScreen('cycle')}
              />
            </View>

            {/* Stress Overview */}
            <View style={styles.stressOverview}>
              <Text style={styles.dashboardCardTitle}>
                💜 Stress Monitoring
              </Text>

              <View style={styles.metricsRow}>
                <View style={styles.metricBox}>
                  <Text style={styles.metricLabel}>
                    Reported Stress
                  </Text>

                  <Text style={styles.metricValue}>
                    {reportedStress === null
                      ? '--'
                      : `${reportedStress}/10`}
                  </Text>

                  <Text style={styles.metricNote}>
                    Your check-in
                  </Text>
                </View>

                <View style={styles.metricBox}>
                  <Text style={styles.metricLabel}>
                    ML Estimate
                  </Text>

                  <Text style={styles.metricValue}>
                    5.8/10
                  </Text>

                  <Text style={styles.metricNote}>
                    Demo prediction
                  </Text>
                </View>
              </View>

              <Text style={styles.demoText}>
                Random Forest model not connected yet.
              </Text>

              <AppButton
                title="Log My Stress"
                onPress={() => setScreen('stress')}
              />
            </View>

            {/* Daily Wellness Metrics */}
            <Text style={styles.sectionTitle}>
              Daily Wellness
            </Text>

            <View style={styles.metricsRow}>
              <View style={styles.wellnessBox}>
                <Text style={styles.wellnessIcon}>
                  🌙
                </Text>

                <Text style={styles.wellnessValue}>
                  7.2 hrs
                </Text>

                <Text style={styles.wellnessLabel}>
                  Sleep
                </Text>
              </View>

              <View style={styles.wellnessBox}>
                <Text style={styles.wellnessIcon}>
                  🚶
                </Text>

                <Text style={styles.wellnessValue}>
                  6,420
                </Text>

                <Text style={styles.wellnessLabel}>
                  Steps
                </Text>
              </View>
            </View>

            <Text style={styles.demoText}>
              Sample lifestyle data — Health Connect not connected.
            </Text>

            {/* AI Wellness Insights */}
            <View style={styles.insightCard}>
              <Text style={styles.dashboardCardTitle}>
                ✨ Your Wellness Insights
              </Text>

              <Text style={styles.insightDescription}>
                Sanjeevni Setu will help you understand
                patterns between stress, menstrual health,
                sleep and daily activities.
              </Text>

              <Text style={styles.demoText}>
                Personalized AI insights require sufficient
                health records.
              </Text>

              <AppButton
                title="Explore Insights"
                onPress={() => setScreen('insights')}
              />
            </View>

            {/* Quick Actions */}
            <Text style={styles.sectionTitle}>
              Quick Actions
            </Text>

            <View style={styles.quickActions}>
              <TouchableOpacity
                style={styles.quickAction}
                onPress={() => setScreen('cycle')}>

                <Text style={styles.quickIcon}>
                  🌸
                </Text>

                <Text style={styles.quickText}>
                  My Cycle
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.quickAction}
                onPress={() => setScreen('stress')}>

                <Text style={styles.quickIcon}>
                  🧠
                </Text>

                <Text style={styles.quickText}>
                  Stress
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.quickAction}
                onPress={() => setScreen('insights')}>

                <Text style={styles.quickIcon}>
                  ✨
                </Text>

                <Text style={styles.quickText}>
                  Insights
                </Text>
              </TouchableOpacity>
            </View>
          </>
        )}

        {/* MENSTRUAL CYCLE SCREEN */}
        {screen === 'cycle' && (
          <>
            <Text style={styles.sectionTitle}>
              Menstrual Health
            </Text>
        
<HealthCard title="📅 Menstrual Calendar">
  

<Calendar
  onDayPress={day => {
    setSelectedDate(day.dateString);
  }}
  markingType="custom"
  markedDates={
    selectedDate
      ? {
          [selectedDate]: {
            customStyles: {
              container: {
                backgroundColor: '#7355A6',
                borderRadius: 20,
              },
              text: {
                color: '#FFFFFF',
                fontWeight: 'bold',
              },
            },
          },
        }
      : {}
  }
  theme={{
    todayTextColor: '#7355A6',
    arrowColor: '#7355A6',
    monthTextColor: '#49356E',
    textMonthFontWeight: 'bold',
  }}
/>




  <Text style={styles.muted}>
    Tap any date to select it.
  </Text>
</HealthCard>

            <HealthCard title="🌸 Current Cycle">
              <Text style={styles.bigValue}>
                Day {cycleDay}
              </Text>

              <Text style={styles.muted}>
                Demonstration cycle
              </Text>

              <Text style={styles.info}>
                Track your menstrual dates, symptoms,
                flow and cycle variations.
              </Text>
            </HealthCard>

            <HealthCard title="📅 Period Tracking">
              <Text style={styles.info}>
                Record the first day of your period.
              </Text>

              <AppButton
                title="Log Period Start (Demo)"
                onPress={() => {
                  setCycleDay(1);
                  setPeriodLogged(true);
                }}
              />

              {periodLogged && (
                <Text style={styles.success}>
                  Demo period start recorded.
                  Cycle day reset to 1.
                </Text>
              )}
            </HealthCard>

            <HealthCard title="🔮 Cycle Prediction">
              <Text style={styles.info}>
                Future versions will estimate upcoming
                menstrual periods using previous
                cycle records.
              </Text>

              <Text style={styles.muted}>
                Prediction unavailable — insufficient
                real data.
              </Text>
            </HealthCard>

            <HealthCard title="🩺 Menstrual Symptoms">
              <Text style={styles.info}>
                Planned symptoms tracking:
                cramps, headaches, fatigue,
                menstrual flow and other symptoms.
              </Text>
            </HealthCard>
          </>
        )}

        {/* STRESS CHECK-IN SCREEN */}
        {screen === 'stress' && (
          <>
            <Text style={styles.sectionTitle}>
              Daily Stress Check-in
            </Text>

            <HealthCard title="🧠 How stressed are you feeling?">
              <Text style={styles.info}>
                Rate your perceived stress today
                from 0 to 10. This check-in is
                completely optional.
              </Text>

              <Text style={styles.stressValue}>
                {stress}/10
              </Text>

              <View style={styles.ratingRow}>
                <TouchableOpacity
                  style={styles.ratingButton}
                  onPress={() =>
                    setStress(Math.max(0, stress - 1))
                  }>
                  <Text style={styles.ratingButtonText}>
                    −
                  </Text>
                </TouchableOpacity>

                <Text style={styles.ratingNumber}>
                  {stress}
                </Text>

                <TouchableOpacity
                  style={styles.ratingButton}
                  onPress={() =>
                    setStress(Math.min(10, stress + 1))
                  }>
                  <Text style={styles.ratingButtonText}>
                    +
                  </Text>
                </TouchableOpacity>
              </View>

              <Text style={styles.muted}>
                0 = No stress     10 = Extreme stress
              </Text>

              <AppButton
                title="Save Stress Rating"
                onPress={() => {
                  setReportedStress(stress);
                  setScreen('home');
                }}
              />
            </HealthCard>

            <HealthCard title="💡 Why Track Stress?">
              <Text style={styles.info}>
                Tracking perceived stress may help
                identify personal patterns alongside
                menstrual symptoms, sleep and
                lifestyle changes.
              </Text>
            </HealthCard>

            <HealthCard title="🤖 Machine Learning">
              <Text style={styles.info}>
                Our planned Random Forest Regressor
                will estimate stress using available
                sleep, activity, heart-rate and HRV
                measurements after suitable training
                and evaluation.
              </Text>

              <Text style={styles.muted}>
                ML estimation is not active
                in this prototype.
              </Text>
            </HealthCard>
          </>
        )}

        {/* WELLNESS INSIGHTS SCREEN */}
        {screen === 'insights' && (
          <>
            <Text style={styles.sectionTitle}>
              AI Wellness Insights
            </Text>

            <HealthCard title="📊 Stress Overview">
              <Text style={styles.label}>
                Latest Reported Stress
              </Text>

              <Text style={styles.bigValue}>
                {reportedStress === null
                  ? 'Not available'
                  : `${reportedStress}/10`}
              </Text>

              <Text style={styles.muted}>
                Based on your optional check-in.
              </Text>
            </HealthCard>

            <HealthCard title="🌸 Menstrual Overview">
              <Text style={styles.bigValue}>
                Day {cycleDay}
              </Text>

              <Text style={styles.muted}>
                Demonstration cycle day.
              </Text>
            </HealthCard>

            <HealthCard title="🧠 Stress–Cycle Intelligence">
              <Text style={styles.info}>
                Sanjeevni Setu aims to analyze
                trends between perceived stress,
                menstrual cycles and physiological
                health measurements.
              </Text>

              <Text style={styles.muted}>
                Personalized analysis requires
                sufficient real, consented
                health records.
              </Text>
            </HealthCard>

            <HealthCard title="🌿 Wellness Suggestions">
              <Text style={styles.info}>
                • Maintain a consistent sleep routine.
                {'\n'}• Take short breaks during stressful work.
                {'\n'}• Stay hydrated.
                {'\n'}• Record significant menstrual symptoms.
              </Text>

              <Text style={styles.muted}>
                General wellness information,
                not medical advice.
              </Text>
            </HealthCard>
          </>
        )}
      </ScrollView>

      {/* BOTTOM NAVIGATION */}
      <View style={styles.navigation}>
        {([
          ['⌂', 'Home', 'home'],
          ['♡', 'Cycle', 'cycle'],
          ['◉', 'Stress', 'stress'],
          ['✦', 'Insights', 'insights'],
        ] as const).map(([icon, label, destination]) => (
          <TouchableOpacity
            key={destination}
            style={styles.navItem}
            onPress={() => setScreen(destination)}>

            <Text
              style={[
                styles.navIcon,
                screen === destination && styles.navActive,
              ]}>
              {icon}
            </Text>

            <Text
              style={[
                styles.navText,
                screen === destination && styles.navActive,
              ]}>
              {label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  app: {
    flex: 1,
    backgroundColor: '#F8F5FC',
  },

  scrollView: {
    flex: 1,
  },

  welcome: {
    flex: 1,
    backgroundColor: '#F8F5FC',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 28,
  },

  logo: {
    fontSize: 78,
    color: '#7355A6',
    marginBottom: 12,
  },

  welcomeTitle: {
    fontSize: 35,
    fontWeight: 'bold',
    color: '#7355A6',
    textAlign: 'center',
  },

  subtitle: {
    fontSize: 17,
    color: '#555555',
    textAlign: 'center',
    marginTop: 15,
    lineHeight: 26,
  },

  welcomeDescription: {
    fontSize: 15,
    color: '#777777',
    textAlign: 'center',
    marginTop: 24,
    marginBottom: 20,
    lineHeight: 24,
  },

  demoLabel: {
    marginTop: 25,
    color: '#999999',
    fontSize: 12,
  },

  content: {
    paddingHorizontal: 18,
    paddingTop: 42,
    paddingBottom: 25,
  },

  header: {
    fontSize: 29,
    color: '#7355A6',
    fontWeight: 'bold',
    textAlign: 'center',
  },

  headerSubtitle: {
    color: '#777777',
    fontSize: 14,
    textAlign: 'center',
    marginTop: 6,
    marginBottom: 25,
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 14,
  },

  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 20,
    marginBottom: 16,
    elevation: 3,
  },

  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#7355A6',
    marginBottom: 12,
  },

  bigValue: {
    fontSize: 31,
    fontWeight: 'bold',
    color: '#292929',
    marginVertical: 6,
  },

  label: {
    fontSize: 15,
    color: '#555555',
    fontWeight: '600',
  },

  muted: {
    fontSize: 13,
    color: '#888888',
    lineHeight: 20,
    marginTop: 6,
  },

  info: {
    fontSize: 15,
    color: '#555555',
    lineHeight: 24,
    marginVertical: 8,
  },

  button: {
    backgroundColor: '#7355A6',
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 18,
  },

  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 15,
  },

  stressValue: {
    fontSize: 46,
    fontWeight: 'bold',
    color: '#7355A6',
    textAlign: 'center',
    marginVertical: 22,
  },

  ratingRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 12,
  },

  ratingButton: {
    backgroundColor: '#E9E1F5',
    width: 55,
    height: 55,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },

  ratingButtonText: {
    fontSize: 30,
    color: '#7355A6',
  },

  ratingNumber: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333333',
    marginHorizontal: 35,
  },

  success: {
    color: '#18865B',
    fontSize: 14,
    marginTop: 12,
    lineHeight: 20,
  },

  divider: {
    height: 1,
    backgroundColor: '#E8E1F0',
    marginVertical: 16,
  },

  navigation: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingTop: 10,
    paddingBottom: 14,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderColor: '#EEE8F5',
  },

  navItem: {
    alignItems: 'center',
    minWidth: 65,
  },

  navIcon: {
    fontSize: 24,
    color: '#999999',
  },

  navText: {
    fontSize: 12,
    color: '#999999',
    marginTop: 4,
  },

  navActive: {
    color: '#7355A6',
    fontWeight: 'bold',
  },

  // HOME DASHBOARD STYLES

  welcomeBanner: {
    backgroundColor: '#EDE5F8',
    padding: 22,
    borderRadius: 20,
    marginBottom: 25,
  },

  greeting: {
    fontSize: 16,
    color: '#7355A6',
    fontWeight: '600',
  },

  bannerTitle: {
    fontSize: 23,
    fontWeight: 'bold',
    color: '#49356E',
    marginTop: 8,
  },

  bannerSubtitle: {
    fontSize: 14,
    color: '#66577A',
    marginTop: 8,
    lineHeight: 21,
  },

  cycleOverview: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 20,
    marginBottom: 20,
    elevation: 3,
  },

  dashboardCardTitle: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#7355A6',
    marginBottom: 14,
  },

  cycleDay: {
    fontSize: 38,
    fontWeight: 'bold',
    color: '#333333',
  },

  secondaryText: {
    fontSize: 14,
    color: '#777777',
    marginTop: 5,
  },

  progressBackground: {
    height: 10,
    backgroundColor: '#EEE8F6',
    borderRadius: 10,
    marginTop: 20,
    overflow: 'hidden',
  },

  progressFill: {
    height: '100%',
    backgroundColor: '#A78BDA',
    borderRadius: 10,
  },

  stressOverview: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 20,
    marginBottom: 25,
    elevation: 3,
  },

  metricsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
    marginTop: 10,
  },

  metricBox: {
    flex: 1,
    backgroundColor: '#F4EFFB',
    padding: 15,
    borderRadius: 15,
  },

  metricLabel: {
    fontSize: 13,
    color: '#655477',
    fontWeight: '600',
  },

  metricValue: {
    fontSize: 27,
    color: '#49356E',
    fontWeight: 'bold',
    marginTop: 10,
  },

  metricNote: {
    fontSize: 12,
    color: '#887B96',
    marginTop: 5,
  },

  wellnessBox: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 18,
    alignItems: 'center',
    elevation: 2,
  },

  wellnessIcon: {
    fontSize: 28,
  },

  wellnessValue: {
    fontSize: 23,
    fontWeight: 'bold',
    color: '#49356E',
    marginTop: 10,
  },

  wellnessLabel: {
    fontSize: 13,
    color: '#777777',
    marginTop: 5,
  },

  demoText: {
    fontSize: 12,
    color: '#8A8491',
    marginTop: 12,
    lineHeight: 19,
  },

  insightCard: {
    backgroundColor: '#F0EAF9',
    padding: 20,
    borderRadius: 20,
    marginTop: 24,
    marginBottom: 25,
  },

  insightDescription: {
    fontSize: 15,
    lineHeight: 24,
    color: '#555555',
  },

  quickActions: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 20,
  },

  quickAction: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    paddingVertical: 20,
    alignItems: 'center',
    elevation: 2,
  },

  quickIcon: {
    fontSize: 27,
  },

  quickText: {
    fontSize: 13,
    color: '#7355A6',
    fontWeight: '600',
    marginTop: 10,
  },
});

export default App;
