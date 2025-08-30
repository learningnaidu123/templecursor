import React from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Image,
} from 'react-native';
import {
  Text,
  Card,
  Button,
  Avatar,
  Chip,
  useTheme,
} from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const HomeScreen = () => {
  const theme = useTheme();
  const navigation = useNavigation();

  const upcomingEvents = [
    {
      id: 1,
      title: 'Guru Purnima Celebrations',
      date: 'July 24, 2024',
      time: '6:00 PM',
      type: 'Festival',
    },
    {
      id: 2,
      title: 'Bhajan Sandhya',
      date: 'July 26, 2024',
      time: '7:00 PM',
      type: 'Cultural',
    },
    {
      id: 3,
      title: 'Vedic Classes',
      date: 'July 28, 2024',
      time: '5:00 PM',
      type: 'Education',
    },
  ];

  const communityStars = [
    {
      id: 1,
      name: 'Priya Sharma',
      avatar: 'https://via.placeholder.com/50',
      contribution: '100+ Sevas',
      category: 'Seva',
    },
    {
      id: 2,
      name: 'Rajesh Kumar',
      avatar: 'https://via.placeholder.com/50',
      contribution: '50+ Posts',
      category: 'Community',
    },
    {
      id: 3,
      name: 'Anita Patel',
      avatar: 'https://via.placeholder.com/50',
      contribution: '200+ Meditation Rounds',
      category: 'Sadhana',
    },
  ];

  const availableSevas = [
    {
      id: 1,
      name: 'Abhishekam',
      description: 'Sacred bath ceremony for the deity',
      duration: '1 hour',
      donation: '₹501',
      available: true,
    },
    {
      id: 2,
      name: 'Archana',
      description: 'Recitation of 108 names of the deity',
      duration: '30 minutes',
      donation: '₹101',
      available: true,
    },
    {
      id: 3,
      name: 'Homa',
      description: 'Sacred fire ceremony',
      duration: '2 hours',
      donation: '₹1001',
      available: false,
    },
  ];

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      {/* Welcome Banner */}
      <View style={[styles.banner, { backgroundColor: theme.colors.primary }]}>
        <View style={styles.bannerContent}>
          <Icon name="temple-hindu" size={40} color={theme.colors.onPrimary} />
          <Text style={[styles.bannerTitle, { color: theme.colors.onPrimary }]}>
            Thayil Sree Shankaranarayan Temple
          </Text>
          <Text style={[styles.bannerSubtitle, { color: theme.colors.onPrimary }]}>
            Welcome to our sacred community
          </Text>
          <Text style={[styles.bannerLocation, { color: theme.colors.onPrimary }]}>
            Kerala, India
          </Text>
        </View>
      </View>

      {/* Quick Actions */}
      <View style={styles.quickActions}>
        <TouchableOpacity
          style={[styles.actionButton, { backgroundColor: theme.colors.secondary }]}
          onPress={() => navigation.navigate('Sadhana' as never)}
        >
          <Icon name="meditation" size={24} color={theme.colors.onSecondary} />
          <Text style={[styles.actionText, { color: theme.colors.onSecondary }]}>
            Track Sadhana
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={[styles.actionButton, { backgroundColor: theme.colors.tertiary }]}
          onPress={() => navigation.navigate('Feeds' as never)}
        >
          <Icon name="post" size={24} color={theme.colors.onTertiary} />
          <Text style={[styles.actionText, { color: theme.colors.onTertiary }]}>
            Community Feed
          </Text>
        </TouchableOpacity>
      </View>

      {/* Upcoming Events */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: theme.colors.onBackground }]}>
            Upcoming Events
          </Text>
          <Button
            mode="text"
            onPress={() => navigation.navigate('Events' as never)}
            textColor={theme.colors.primary}
          >
            View All
          </Button>
        </View>
        
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {upcomingEvents.map((event) => (
            <Card key={event.id} style={styles.eventCard}>
              <Card.Content>
                <Chip
                  mode="outlined"
                  textStyle={{ color: theme.colors.primary }}
                  style={{ alignSelf: 'flex-start', marginBottom: 8 }}
                >
                  {event.type}
                </Chip>
                <Text style={[styles.eventTitle, { color: theme.colors.onSurface }]}>
                  {event.title}
                </Text>
                <Text style={[styles.eventDate, { color: theme.colors.onSurfaceVariant }]}>
                  {event.date} • {event.time}
                </Text>
              </Card.Content>
            </Card>
          ))}
        </ScrollView>
      </View>

      {/* Community Stars */}
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: theme.colors.onBackground }]}>
          Community Stars
        </Text>
        <View style={styles.starsContainer}>
          {communityStars.map((star) => (
            <Card key={star.id} style={styles.starCard}>
              <Card.Content style={styles.starContent}>
                <Avatar.Image size={40} source={{ uri: star.avatar }} />
                <View style={styles.starInfo}>
                  <Text style={[styles.starName, { color: theme.colors.onSurface }]}>
                    {star.name}
                  </Text>
                  <Text style={[styles.starContribution, { color: theme.colors.onSurfaceVariant }]}>
                    {star.contribution}
                  </Text>
                  <Chip
                    mode="outlined"
                    textStyle={{ fontSize: 10 }}
                    style={{ alignSelf: 'flex-start', marginTop: 4 }}
                  >
                    {star.category}
                  </Chip>
                </View>
              </Card.Content>
            </Card>
          ))}
        </View>
      </View>

      {/* Available Sevas */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: theme.colors.onBackground }]}>
            Available Sevas
          </Text>
          <Button
            mode="text"
            onPress={() => navigation.navigate('Sevas' as never)}
            textColor={theme.colors.primary}
          >
            View All
          </Button>
        </View>
        
        {availableSevas.map((seva) => (
          <Card key={seva.id} style={styles.sevaCard}>
            <Card.Content>
              <View style={styles.sevaHeader}>
                <Text style={[styles.sevaName, { color: theme.colors.onSurface }]}>
                  {seva.name}
                </Text>
                <Chip
                  mode={seva.available ? 'contained' : 'outlined'}
                  textStyle={{ color: seva.available ? theme.colors.onSuccess : theme.colors.onSurfaceVariant }}
                  style={{
                    backgroundColor: seva.available ? theme.colors.successContainer : 'transparent',
                  }}
                >
                  {seva.available ? 'Available' : 'Unavailable'}
                </Chip>
              </View>
              <Text style={[styles.sevaDescription, { color: theme.colors.onSurfaceVariant }]}>
                {seva.description}
              </Text>
              <View style={styles.sevaDetails}>
                <Text style={[styles.sevaDetail, { color: theme.colors.onSurfaceVariant }]}>
                  Duration: {seva.duration}
                </Text>
                <Text style={[styles.sevaDetail, { color: theme.colors.onSurfaceVariant }]}>
                  Donation: {seva.donation}
                </Text>
              </View>
              {seva.available && (
                <Button
                  mode="contained"
                  onPress={() => navigation.navigate('Sevas' as never)}
                  style={{ marginTop: 8 }}
                  buttonColor={theme.colors.primary}
                >
                  Book Seva
                </Button>
              )}
            </Card.Content>
          </Card>
        ))}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  banner: {
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 200,
  },
  bannerContent: {
    alignItems: 'center',
  },
  bannerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 16,
    marginBottom: 8,
  },
  bannerSubtitle: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 4,
  },
  bannerLocation: {
    fontSize: 14,
    opacity: 0.8,
  },
  quickActions: {
    flexDirection: 'row',
    padding: 16,
    gap: 12,
  },
  actionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    borderRadius: 12,
    gap: 8,
  },
  actionText: {
    fontSize: 14,
    fontWeight: '600',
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
  eventCard: {
    width: 200,
    marginRight: 12,
  },
  eventTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  eventDate: {
    fontSize: 14,
  },
  starsContainer: {
    gap: 12,
  },
  starCard: {
    marginBottom: 8,
  },
  starContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  starInfo: {
    flex: 1,
  },
  starName: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 2,
  },
  starContribution: {
    fontSize: 14,
    marginBottom: 4,
  },
  sevaCard: {
    marginBottom: 12,
  },
  sevaHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  sevaName: {
    fontSize: 18,
    fontWeight: '600',
  },
  sevaDescription: {
    fontSize: 14,
    marginBottom: 12,
  },
  sevaDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  sevaDetail: {
    fontSize: 14,
  },
});

export default HomeScreen;
