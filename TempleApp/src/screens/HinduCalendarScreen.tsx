import React, { useState } from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import {
  Text,
  Card,
  Chip,
  useTheme,
  Button,
  Divider,
} from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import moment from 'moment';

const HinduCalendarScreen = () => {
  const theme = useTheme();
  const [selectedDate, setSelectedDate] = useState(moment());

  const todayMuhurtas = [
    {
      id: 1,
      name: 'Brahma Muhurta',
      time: '4:30 AM - 6:00 AM',
      description: 'Best time for meditation, spiritual practices, and study of scriptures',
      isActive: moment().hour() >= 4 && moment().hour() < 6,
      benefits: ['Enhanced concentration', 'Spiritual growth', 'Mental clarity'],
    },
    {
      id: 2,
      name: 'Sandhya Kaal',
      time: '6:00 PM - 7:30 PM',
      description: 'Evening prayer time, ideal for evening rituals and meditation',
      isActive: moment().hour() >= 18 && moment().hour() < 19.5,
      benefits: ['Evening prayers', 'Family rituals', 'Peaceful meditation'],
    },
    {
      id: 3,
      name: 'Nishita Kaal',
      time: '11:30 PM - 12:30 AM',
      description: 'Midnight meditation time, powerful for deep spiritual practices',
      isActive: moment().hour() >= 23.5 || moment().hour() < 0.5,
      benefits: ['Deep meditation', 'Spiritual awakening', 'Inner peace'],
    },
    {
      id: 4,
      name: 'Abhijit Muhurta',
      time: '11:45 AM - 12:30 PM',
      description: 'Auspicious time for starting new ventures and important activities',
      isActive: moment().hour() >= 11.75 && moment().hour() < 12.5,
      benefits: ['New beginnings', 'Success in ventures', 'Positive outcomes'],
    },
  ];

  const weeklyMuhurtas = [
    {
      day: 'Monday',
      muhurtas: [
        { name: 'Brahma Muhurta', time: '4:30 AM - 6:00 AM', type: 'Meditation' },
        { name: 'Abhijit', time: '11:45 AM - 12:30 PM', type: 'Auspicious' },
        { name: 'Sandhya', time: '6:00 PM - 7:30 PM', type: 'Prayer' },
      ],
    },
    {
      day: 'Tuesday',
      muhurtas: [
        { name: 'Brahma Muhurta', time: '4:30 AM - 6:00 AM', type: 'Meditation' },
        { name: 'Abhijit', time: '11:45 AM - 12:30 PM', type: 'Auspicious' },
        { name: 'Sandhya', time: '6:00 PM - 7:30 PM', type: 'Prayer' },
      ],
    },
    {
      day: 'Wednesday',
      muhurtas: [
        { name: 'Brahma Muhurta', time: '4:30 AM - 6:00 AM', type: 'Meditation' },
        { name: 'Abhijit', time: '11:45 AM - 12:30 PM', type: 'Auspicious' },
        { name: 'Sandhya', time: '6:00 PM - 7:30 PM', type: 'Prayer' },
      ],
    },
    {
      day: 'Thursday',
      muhurtas: [
        { name: 'Brahma Muhurta', time: '4:30 AM - 6:00 AM', type: 'Meditation' },
        { name: 'Abhijit', time: '11:45 AM - 12:30 PM', type: 'Auspicious' },
        { name: 'Sandhya', time: '6:00 PM - 7:30 PM', type: 'Prayer' },
      ],
    },
    {
      day: 'Friday',
      muhurtas: [
        { name: 'Brahma Muhurta', time: '4:30 AM - 6:00 AM', type: 'Meditation' },
        { name: 'Abhijit', time: '11:45 AM - 12:30 PM', type: 'Auspicious' },
        { name: 'Sandhya', time: '6:00 PM - 7:30 PM', type: 'Prayer' },
      ],
    },
    {
      day: 'Saturday',
      muhurtas: [
        { name: 'Brahma Muhurta', time: '4:30 AM - 6:00 AM', type: 'Meditation' },
        { name: 'Abhijit', time: '11:45 AM - 12:30 PM', type: 'Auspicious' },
        { name: 'Sandhya', time: '6:00 PM - 7:30 PM', type: 'Prayer' },
      ],
    },
    {
      day: 'Sunday',
      muhurtas: [
        { name: 'Brahma Muhurta', time: '4:30 AM - 6:00 AM', type: 'Meditation' },
        { name: 'Abhijit', time: '11:45 AM - 12:30 PM', type: 'Auspicious' },
        { name: 'Sandhya', time: '6:00 PM - 7:30 PM', type: 'Prayer' },
      ],
    },
  ];

  const upcomingFestivals = [
    {
      id: 1,
      name: 'Guru Purnima',
      date: 'July 24, 2024',
      description: 'Day to honor spiritual teachers and gurus',
      significance: 'Express gratitude to spiritual mentors',
    },
    {
      id: 2,
      name: 'Raksha Bandhan',
      date: 'August 19, 2024',
      description: 'Celebration of brother-sister bond',
      significance: 'Strengthen family relationships',
    },
    {
      id: 3,
      name: 'Krishna Janmashtami',
      date: 'August 26, 2024',
      description: 'Birth celebration of Lord Krishna',
      significance: 'Devotional practices and bhajans',
    },
    {
      id: 4,
      name: 'Ganesh Chaturthi',
      date: 'September 7, 2024',
      description: 'Birth celebration of Lord Ganesha',
      significance: 'New beginnings and obstacle removal',
    },
  ];

  const getCurrentTithi = () => {
    // This would typically come from a Hindu calendar API
    return 'Shukla Paksha, Tritiya Tithi';
  };

  const getCurrentNakshatra = () => {
    // This would typically come from a Hindu calendar API
    return 'Rohini Nakshatra';
  };

  const getCurrentYoga = () => {
    // This would typically come from a Hindu calendar API
    return 'Shiva Yoga';
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      {/* Header */}
      <View style={[styles.header, { backgroundColor: theme.colors.primary }]}>
        <Icon name="calendar" size={40} color={theme.colors.onPrimary} />
        <Text style={[styles.headerTitle, { color: theme.colors.onPrimary }]}>
          Hindu Calendar & Muhurtas
        </Text>
        <Text style={[styles.headerSubtitle, { color: theme.colors.onPrimary }]}>
          Auspicious timings and spiritual guidance
        </Text>
      </View>

      {/* Current Date Info */}
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: theme.colors.onBackground }]}>
          Today's Auspicious Information
        </Text>
        <Card style={styles.dateCard}>
          <Card.Content>
            <View style={styles.dateHeader}>
              <Text style={[styles.currentDate, { color: theme.colors.onSurface }]}>
                {selectedDate.format('dddd, MMMM Do, YYYY')}
              </Text>
              <Text style={[styles.hinduDate, { color: theme.colors.onSurfaceVariant }]}>
                {getCurrentTithi()}
              </Text>
            </View>
            
            <Divider style={{ marginVertical: 16 }} />
            
            <View style={styles.astrologicalInfo}>
              <View style={styles.astroItem}>
                <Text style={[styles.astroLabel, { color: theme.colors.onSurfaceVariant }]}>
                  Tithi
                </Text>
                <Text style={[styles.astroValue, { color: theme.colors.primary }]}>
                  {getCurrentTithi()}
                </Text>
              </View>
              <View style={styles.astroItem}>
                <Text style={[styles.astroLabel, { color: theme.colors.onSurfaceVariant }]}>
                  Nakshatra
                </Text>
                <Text style={[styles.astroValue, { color: theme.colors.secondary }]}>
                  {getCurrentNakshatra()}
                </Text>
              </View>
              <View style={styles.astroItem}>
                <Text style={[styles.astroLabel, { color: theme.colors.onSurfaceVariant }]}>
                  Yoga
                </Text>
                <Text style={[styles.astroValue, { color: theme.colors.tertiary }]}>
                  {getCurrentYoga()}
                </Text>
              </View>
            </View>
          </Card.Content>
        </Card>
      </View>

      {/* Today's Muhurtas */}
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: theme.colors.onBackground }]}>
          Today's Muhurtas
        </Text>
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
              
              <View style={styles.benefitsContainer}>
                <Text style={[styles.benefitsTitle, { color: theme.colors.onSurface }]}>
                  Benefits:
                </Text>
                {muhurta.benefits.map((benefit, index) => (
                  <View key={index} style={styles.benefitItem}>
                    <Icon name="check-circle" size={16} color={theme.colors.success} />
                    <Text style={[styles.benefitText, { color: theme.colors.onSurfaceVariant }]}>
                      {benefit}
                    </Text>
                  </View>
                ))}
              </View>
            </Card.Content>
          </Card>
        ))}
      </View>

      {/* Weekly Muhurtas */}
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: theme.colors.onBackground }]}>
          Weekly Muhurtas
        </Text>
        <Card style={styles.weeklyCard}>
          <Card.Content>
            {weeklyMuhurtas.map((day, index) => (
              <View key={index}>
                <View style={styles.dayHeader}>
                  <Text style={[styles.dayName, { color: theme.colors.primary }]}>
                    {day.day}
                  </Text>
                </View>
                {day.muhurtas.map((muhurta, mIndex) => (
                  <View key={mIndex} style={styles.weeklyMuhurta}>
                    <View style={styles.muhurtaTimeInfo}>
                      <Text style={[styles.muhurtaTimeText, { color: theme.colors.onSurface }]}>
                        {muhurta.time}
                      </Text>
                      <Chip
                        mode="outlined"
                        textStyle={{ fontSize: 10 }}
                        style={{ marginLeft: 8 }}
                      >
                        {muhurta.type}
                      </Chip>
                    </View>
                    <Text style={[styles.muhurtaNameText, { color: theme.colors.onSurfaceVariant }]}>
                      {muhurta.name}
                    </Text>
                  </View>
                ))}
                {index < weeklyMuhurtas.length - 1 && (
                  <Divider style={{ marginVertical: 12 }} />
                )}
              </View>
            ))}
          </Card.Content>
        </Card>
      </View>

      {/* Upcoming Festivals */}
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: theme.colors.onBackground }]}>
          Upcoming Festivals
        </Text>
        {upcomingFestivals.map((festival) => (
          <Card key={festival.id} style={styles.festivalCard}>
            <Card.Content>
              <View style={styles.festivalHeader}>
                <View style={styles.festivalInfo}>
                  <Text style={[styles.festivalName, { color: theme.colors.onSurface }]}>
                    {festival.name}
                  </Text>
                  <Text style={[styles.festivalDate, { color: theme.colors.onSurfaceVariant }]}>
                    {festival.date}
                  </Text>
                </View>
                <Icon name="calendar-star" size={24} color={theme.colors.secondary} />
              </View>
              
              <Text style={[styles.festivalDescription, { color: theme.colors.onSurfaceVariant }]}>
                {festival.description}
              </Text>
              
              <View style={styles.significanceContainer}>
                <Text style={[styles.significanceTitle, { color: theme.colors.onSurface }]}>
                  Significance:
                </Text>
                <Text style={[styles.significanceText, { color: theme.colors.onSurfaceVariant }]}>
                  {festival.significance}
                </Text>
              </View>
            </Card.Content>
          </Card>
        ))}
      </View>

      {/* Tips Section */}
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: theme.colors.onBackground }]}>
          Spiritual Tips
        </Text>
        <Card style={styles.tipsCard}>
          <Card.Content>
            <View style={styles.tipItem}>
              <Icon name="lightbulb" size={20} color={theme.colors.secondary} />
              <Text style={[styles.tipText, { color: theme.colors.onSurface }]}>
                Wake up during Brahma Muhurta for maximum spiritual benefits
              </Text>
            </View>
            <View style={styles.tipItem}>
              <Icon name="lightbulb" size={20} color={theme.colors.secondary} />
              <Text style={[styles.tipText, { color: theme.colors.onSurface }]}>
                Practice meditation during Sandhya Kaal for peaceful mind
              </Text>
            </View>
            <View style={styles.tipItem}>
              <Icon name="lightbulb" size={20} color={theme.colors.secondary} />
              <Text style={[styles.tipText, { color: theme.colors.onSurface }]}>
                Start new ventures during Abhijit Muhurta for success
              </Text>
            </View>
            <View style={styles.tipItem}>
              <Icon name="lightbulb" size={20} color={theme.colors.secondary} />
              <Text style={[styles.tipText, { color: theme.colors.onSurface }]}>
                Perform spiritual practices during Nishita Kaal for deep meditation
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
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  dateCard: {
    marginBottom: 8,
  },
  dateHeader: {
    alignItems: 'center',
  },
  currentDate: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  hinduDate: {
    fontSize: 16,
    textAlign: 'center',
  },
  astrologicalInfo: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  astroItem: {
    alignItems: 'center',
  },
  astroLabel: {
    fontSize: 14,
    marginBottom: 4,
  },
  astroValue: {
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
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
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 2,
  },
  muhurtaTime: {
    fontSize: 14,
  },
  muhurtaDescription: {
    fontSize: 14,
    marginBottom: 12,
    lineHeight: 20,
  },
  benefitsContainer: {
    marginTop: 8,
  },
  benefitsTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
  },
  benefitItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  benefitText: {
    fontSize: 14,
    marginLeft: 8,
  },
  weeklyCard: {
    marginBottom: 8,
  },
  dayHeader: {
    marginBottom: 12,
  },
  dayName: {
    fontSize: 18,
    fontWeight: '600',
  },
  weeklyMuhurta: {
    marginBottom: 8,
  },
  muhurtaTimeInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  muhurtaTimeText: {
    fontSize: 14,
    fontWeight: '600',
  },
  muhurtaNameText: {
    fontSize: 14,
  },
  festivalCard: {
    marginBottom: 8,
  },
  festivalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  festivalInfo: {
    flex: 1,
  },
  festivalName: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 2,
  },
  festivalDate: {
    fontSize: 14,
  },
  festivalDescription: {
    fontSize: 14,
    marginBottom: 12,
    lineHeight: 20,
  },
  significanceContainer: {
    marginTop: 8,
  },
  significanceTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  significanceText: {
    fontSize: 14,
    lineHeight: 20,
  },
  tipsCard: {
    marginBottom: 8,
  },
  tipItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  tipText: {
    flex: 1,
    fontSize: 14,
    lineHeight: 20,
    marginLeft: 12,
  },
});

export default HinduCalendarScreen;
