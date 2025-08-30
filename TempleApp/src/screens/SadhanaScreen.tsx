import React, { useState, useEffect } from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from 'react-native';
import {
  Text,
  Card,
  Button,
  TextInput,
  ProgressBar,
  Chip,
  useTheme,
  Divider,
} from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import moment from 'moment';

const SadhanaScreen = () => {
  const theme = useTheme();
  const navigation = useNavigation();
  const [meditationRounds, setMeditationRounds] = useState(0);
  const [todaySadhana, setTodaySadhana] = useState({
    rounds: 0,
    duration: 0,
    streak: 0,
    longestStreak: 0,
  });

  const todayMuhurtas = [
    {
      id: 1,
      name: 'Brahma Muhurta',
      time: '4:30 AM - 6:00 AM',
      description: 'Best time for meditation and spiritual practices',
      isActive: moment().hour() >= 4 && moment().hour() < 6,
    },
    {
      id: 2,
      name: 'Sandhya Kaal',
      time: '6:00 PM - 7:30 PM',
      description: 'Evening prayer time',
      isActive: moment().hour() >= 18 && moment().hour() < 19.5,
    },
    {
      id: 3,
      name: 'Nishita Kaal',
      time: '11:30 PM - 12:30 AM',
      description: 'Midnight meditation time',
      isActive: moment().hour() >= 23.5 || moment().hour() < 0.5,
    },
  ];

  const weeklyProgress = [
    { day: 'Mon', rounds: 5, target: 8 },
    { day: 'Tue', rounds: 7, target: 8 },
    { day: 'Wed', rounds: 8, target: 8 },
    { day: 'Thu', rounds: 6, target: 8 },
    { day: 'Fri', rounds: 8, target: 8 },
    { day: 'Sat', rounds: 4, target: 8 },
    { day: 'Sun', rounds: 0, target: 8 },
  ];

  const handleUpdateSadhana = () => {
    if (meditationRounds > 0) {
      setTodaySadhana(prev => ({
        ...prev,
        rounds: meditationRounds,
        duration: meditationRounds * 15, // Assuming 15 minutes per round
        streak: prev.streak + 1,
        longestStreak: Math.max(prev.longestStreak, prev.streak + 1),
      }));
      setMeditationRounds(0);
      Alert.alert('Success', 'Sadhana updated successfully!');
    } else {
      Alert.alert('Error', 'Please enter the number of meditation rounds');
    }
  };

  const getCurrentStreakColor = () => {
    if (todaySadhana.streak >= 7) return theme.colors.success;
    if (todaySadhana.streak >= 3) return theme.colors.warning;
    return theme.colors.primary;
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      {/* Header */}
      <View style={[styles.header, { backgroundColor: theme.colors.primary }]}>
        <Icon name="meditation" size={40} color={theme.colors.onPrimary} />
        <Text style={[styles.headerTitle, { color: theme.colors.onPrimary }]}>
          Sadhana Tracker
        </Text>
        <Text style={[styles.headerSubtitle, { color: theme.colors.onPrimary }]}>
          Track your daily spiritual practices
        </Text>
      </View>

      {/* Today's Progress */}
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: theme.colors.onBackground }]}>
          Today's Progress
        </Text>
        <Card style={styles.progressCard}>
          <Card.Content>
            <View style={styles.streakContainer}>
              <View style={styles.streakInfo}>
                <Text style={[styles.streakLabel, { color: theme.colors.onSurfaceVariant }]}>
                  Current Streak
                </Text>
                <Text style={[styles.streakValue, { color: getCurrentStreakColor() }]}>
                  {todaySadhana.streak} days
                </Text>
              </View>
              <View style={styles.streakInfo}>
                <Text style={[styles.streakLabel, { color: theme.colors.onSurfaceVariant }]}>
                  Longest Streak
                </Text>
                <Text style={[styles.streakValue, { color: theme.colors.onSurface }]}>
                  {todaySadhana.longestStreak} days
                </Text>
              </View>
            </View>
            
            <Divider style={{ marginVertical: 16 }} />
            
            <View style={styles.todayStats}>
              <View style={styles.statItem}>
                <Text style={[styles.statValue, { color: theme.colors.primary }]}>
                  {todaySadhana.rounds}
                </Text>
                <Text style={[styles.statLabel, { color: theme.colors.onSurfaceVariant }]}>
                  Rounds Today
                </Text>
              </View>
              <View style={styles.statItem}>
                <Text style={[styles.statValue, { color: theme.colors.secondary }]}>
                  {todaySadhana.duration}
                </Text>
                <Text style={[styles.statLabel, { color: theme.colors.onSurfaceVariant }]}>
                  Minutes
                </Text>
              </View>
            </View>
          </Card.Content>
        </Card>
      </View>

      {/* Update Sadhana */}
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: theme.colors.onBackground }]}>
          Update Today's Sadhana
        </Text>
        <Card style={styles.updateCard}>
          <Card.Content>
            <Text style={[styles.inputLabel, { color: theme.colors.onSurface }]}>
              How many rounds of meditation did you complete today?
            </Text>
            <TextInput
              mode="outlined"
              label="Number of Rounds"
              value={meditationRounds.toString()}
              onChangeText={(text) => setMeditationRounds(parseInt(text) || 0)}
              keyboardType="numeric"
              style={{ marginBottom: 16 }}
              outlineColor={theme.colors.outline}
              activeOutlineColor={theme.colors.primary}
            />
            <Button
              mode="contained"
              onPress={handleUpdateSadhana}
              buttonColor={theme.colors.primary}
              disabled={meditationRounds === 0}
            >
              Update Sadhana
            </Button>
          </Card.Content>
        </Card>
      </View>

      {/* Weekly Progress */}
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: theme.colors.onBackground }]}>
          Weekly Progress
        </Text>
        <Card style={styles.weeklyCard}>
          <Card.Content>
            <View style={styles.weeklyContainer}>
              {weeklyProgress.map((day, index) => (
                <View key={index} style={styles.dayProgress}>
                  <Text style={[styles.dayLabel, { color: theme.colors.onSurfaceVariant }]}>
                    {day.day}
                  </Text>
                  <View style={styles.progressBar}>
                    <ProgressBar
                      progress={day.rounds / day.target}
                      color={day.rounds >= day.target ? theme.colors.success : theme.colors.primary}
                      style={{ height: 8, borderRadius: 4 }}
                    />
                  </View>
                  <Text style={[styles.dayRounds, { color: theme.colors.onSurface }]}>
                    {day.rounds}/{day.target}
                  </Text>
                </View>
              ))}
            </View>
          </Card.Content>
        </Card>
      </View>

      {/* Today's Muhurtas */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: theme.colors.onBackground }]}>
            Today's Muhurtas
          </Text>
          <TouchableOpacity
            onPress={() => navigation.navigate('HinduCalendar' as never)}
            style={styles.muhurtaButton}
          >
            <Text style={[styles.muhurtaButtonText, { color: theme.colors.primary }]}>
              View Calendar
            </Text>
            <Icon name="calendar" size={16} color={theme.colors.primary} />
          </TouchableOpacity>
        </View>
        
        {todayMuhurtas.map((muhurta) => (
          <Card key={muhurta.id} style={styles.muhurtaCard}>
            <Card.Content>
              <View style={styles.muhurtaHeader}>
                <View style={styles.muhurtaInfo}>
                  <Text style={[styles.muhurtaName, { color: theme.colors.onSurface }]}>
                    {muhurta.name}
                  </Text>
                  <Text style={[styles.muhurtaTime, { color: theme.colors.onSurfaceVariant }]}>
                    {muhurta.time}
                  </Text>
                </View>
                <Chip
                  mode={muhurta.isActive ? 'contained' : 'outlined'}
                  textStyle={{ color: muhurta.isActive ? theme.colors.onSuccess : theme.colors.onSurfaceVariant }}
                  style={{
                    backgroundColor: muhurta.isActive ? theme.colors.successContainer : 'transparent',
                  }}
                >
                  {muhurta.isActive ? 'Active Now' : 'Upcoming'}
                </Chip>
              </View>
              <Text style={[styles.muhurtaDescription, { color: theme.colors.onSurfaceVariant }]}>
                {muhurta.description}
              </Text>
            </Card.Content>
          </Card>
        ))}
      </View>

      {/* Quick Tips */}
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: theme.colors.onBackground }]}>
          Sadhana Tips
        </Text>
        <Card style={styles.tipsCard}>
          <Card.Content>
            <View style={styles.tipItem}>
              <Icon name="lightbulb" size={20} color={theme.colors.secondary} />
              <Text style={[styles.tipText, { color: theme.colors.onSurface }]}>
                Start with just 5 minutes daily and gradually increase
              </Text>
            </View>
            <View style={styles.tipItem}>
              <Icon name="lightbulb" size={20} color={theme.colors.secondary} />
              <Text style={[styles.tipText, { color: theme.colors.onSurface }]}>
                Practice at the same time each day for better consistency
              </Text>
            </View>
            <View style={styles.tipItem}>
              <Icon name="lightbulb" size={20} color={theme.colors.secondary} />
              <Text style={[styles.tipText, { color: theme.colors.onSurface }]}>
                Use Brahma Muhurta (4:30-6:00 AM) for maximum benefits
              </Text>
            </View>
          </Card.Content>
        </Card>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 150,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 16,
    marginBottom: 8,
  },
  headerSubtitle: {
    fontSize: 16,
    textAlign: 'center',
    opacity: 0.9,
  },
  section: {
    padding: 16,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  progressCard: {
    marginBottom: 8,
  },
  streakContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  streakInfo: {
    alignItems: 'center',
  },
  streakLabel: {
    fontSize: 14,
    marginBottom: 4,
  },
  streakValue: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  todayStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statItem: {
    alignItems: 'center',
  },
  statValue: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 14,
  },
  updateCard: {
    marginBottom: 8,
  },
  inputLabel: {
    fontSize: 16,
    marginBottom: 12,
  },
  weeklyCard: {
    marginBottom: 8,
  },
  weeklyContainer: {
    gap: 12,
  },
  dayProgress: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  dayLabel: {
    width: 30,
    fontSize: 14,
    fontWeight: '600',
  },
  progressBar: {
    flex: 1,
  },
  dayRounds: {
    width: 40,
    fontSize: 12,
    textAlign: 'right',
  },
  muhurtaButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  muhurtaButtonText: {
    fontSize: 14,
    fontWeight: '600',
  },
  muhurtaCard: {
    marginBottom: 8,
  },
  muhurtaHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  muhurtaInfo: {
    flex: 1,
  },
  muhurtaName: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 2,
  },
  muhurtaTime: {
    fontSize: 14,
  },
  muhurtaDescription: {
    fontSize: 14,
  },
  tipsCard: {
    marginBottom: 8,
  },
  tipItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    marginBottom: 12,
  },
  tipText: {
    flex: 1,
    fontSize: 14,
    lineHeight: 20,
  },
});

export default SadhanaScreen;
