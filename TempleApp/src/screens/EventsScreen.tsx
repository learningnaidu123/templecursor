import React, { useState } from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Image,
  Alert,
} from 'react-native';
import {
  Text,
  Card,
  Button,
  Chip,
  useTheme,
  Searchbar,
  FAB,
} from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import moment from 'moment';

const EventsScreen = () => {
  const theme = useTheme();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const events = [
    {
      id: 1,
      title: 'Guru Purnima Celebrations',
      description: 'Join us for a special celebration honoring our spiritual teachers and gurus. The day will include special prayers, bhajans, and discourses.',
      date: 'July 24, 2024',
      time: '6:00 PM - 9:00 PM',
      location: 'Main Temple Hall',
      category: 'Festival',
      image: 'https://via.placeholder.com/300x200',
      isRegistered: false,
      maxParticipants: 200,
      currentParticipants: 150,
      price: 'Free',
      organizer: 'Temple Committee',
      highlights: ['Special Aarti', 'Guru Vandana', 'Bhajan Session', 'Prasad Distribution'],
    },
    {
      id: 2,
      title: 'Bhajan Sandhya',
      description: 'An evening of devotional singing and bhajans. All are welcome to participate and experience the divine atmosphere.',
      date: 'July 26, 2024',
      time: '7:00 PM - 8:30 PM',
      location: 'Bhajan Hall',
      category: 'Cultural',
      image: 'https://via.placeholder.com/300x200',
      isRegistered: true,
      maxParticipants: 100,
      currentParticipants: 75,
      price: 'Free',
      organizer: 'Bhajan Group',
      highlights: ['Group Bhajans', 'Devotional Songs', 'Community Singing'],
    },
    {
      id: 3,
      title: 'Vedic Classes for Children',
      description: 'Learn the basics of Vedic scriptures, Sanskrit, and spiritual values. Classes are designed for children aged 8-15 years.',
      date: 'July 28, 2024',
      time: '5:00 PM - 6:30 PM',
      location: 'Education Center',
      category: 'Education',
      image: 'https://via.placeholder.com/300x200',
      isRegistered: false,
      maxParticipants: 30,
      currentParticipants: 20,
      price: '₹500/month',
      organizer: 'Vedic Education Department',
      highlights: ['Sanskrit Learning', 'Vedic Stories', 'Moral Values', 'Interactive Sessions'],
    },
    {
      id: 4,
      title: 'Meditation Workshop',
      description: 'Learn various meditation techniques and practices. Suitable for beginners and advanced practitioners.',
      date: 'July 30, 2024',
      time: '6:00 AM - 8:00 AM',
      location: 'Meditation Hall',
      category: 'Spiritual',
      image: 'https://via.placeholder.com/300x200',
      isRegistered: false,
      maxParticipants: 50,
      currentParticipants: 35,
      price: '₹200',
      organizer: 'Spiritual Development Team',
      highlights: ['Breathing Techniques', 'Mindfulness', 'Guided Meditation', 'Q&A Session'],
    },
    {
      id: 5,
      title: 'Temple Cleanliness Drive',
      description: 'Join our community service initiative to maintain the temple premises. All volunteers welcome.',
      date: 'August 2, 2024',
      time: '8:00 AM - 11:00 AM',
      location: 'Temple Premises',
      category: 'Service',
      image: 'https://via.placeholder.com/300x200',
      isRegistered: false,
      maxParticipants: 100,
      currentParticipants: 45,
      price: 'Free',
      organizer: 'Temple Maintenance Team',
      highlights: ['Community Service', 'Temple Care', 'Team Building', 'Refreshments'],
    },
  ];

  const categories = ['All', 'Festival', 'Cultural', 'Education', 'Spiritual', 'Service'];

  const filteredEvents = events.filter(event => {
    const matchesSearch = event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         event.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === null || selectedCategory === 'All' || event.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleRegister = (eventId: number) => {
    Alert.alert('Registration', 'Event registration successful!');
  };

  const handleUnregister = (eventId: number) => {
    Alert.alert('Unregister', 'Are you sure you want to unregister from this event?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Unregister', style: 'destructive', onPress: () => Alert.alert('Unregistered', 'Successfully unregistered from the event') },
    ]);
  };

  const getParticipantColor = (current: number, max: number) => {
    const percentage = current / max;
    if (percentage >= 0.8) return theme.colors.error;
    if (percentage >= 0.6) return theme.colors.warning;
    return theme.colors.success;
  };

  const renderEvent = (event: any) => (
    <Card key={event.id} style={styles.eventCard}>
      <Card.Cover source={{ uri: event.image }} style={styles.eventImage} />
      <Card.Content>
        <View style={styles.eventHeader}>
          <Chip
            mode="outlined"
            textStyle={{ color: theme.colors.primary }}
            style={{ alignSelf: 'flex-start', marginBottom: 8 }}
          >
            {event.category}
          </Chip>
          <Text style={[styles.eventTitle, { color: theme.colors.onSurface }]}>
            {event.title}
          </Text>
        </View>

        <Text style={[styles.eventDescription, { color: theme.colors.onSurfaceVariant }]}>
          {event.description}
        </Text>

        <View style={styles.eventDetails}>
          <View style={styles.detailItem}>
            <Icon name="calendar" size={16} color={theme.colors.onSurfaceVariant} />
            <Text style={[styles.detailText, { color: theme.colors.onSurfaceVariant }]}>
              {event.date}
            </Text>
          </View>
          <View style={styles.detailItem}>
            <Icon name="clock" size={16} color={theme.colors.onSurfaceVariant} />
            <Text style={[styles.detailText, { color: theme.colors.onSurfaceVariant }]}>
              {event.time}
            </Text>
          </View>
          <View style={styles.detailItem}>
            <Icon name="map-marker" size={16} color={theme.colors.onSurfaceVariant} />
            <Text style={[styles.detailText, { color: theme.colors.onSurfaceVariant }]}>
              {event.location}
            </Text>
          </View>
        </View>

        <View style={styles.eventHighlights}>
          <Text style={[styles.highlightsTitle, { color: theme.colors.onSurface }]}>
            Highlights:
          </Text>
          <View style={styles.highlightsList}>
            {event.highlights.map((highlight, index) => (
              <View key={index} style={styles.highlightItem}>
                <Icon name="check-circle" size={16} color={theme.colors.success} />
                <Text style={[styles.highlightText, { color: theme.colors.onSurfaceVariant }]}>
                  {highlight}
                </Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.eventFooter}>
          <View style={styles.participantInfo}>
            <Text style={[styles.participantText, { color: theme.colors.onSurfaceVariant }]}>
              {event.currentParticipants}/{event.maxParticipants} participants
            </Text>
            <View style={styles.participantBar}>
              <View
                style={[
                  styles.participantFill,
                  {
                    width: `${(event.currentParticipants / event.maxParticipants) * 100}%`,
                    backgroundColor: getParticipantColor(event.currentParticipants, event.maxParticipants),
                  },
                ]}
              />
            </View>
          </View>

          <View style={styles.eventActions}>
            <Text style={[styles.eventPrice, { color: theme.colors.primary }]}>
              {event.price}
            </Text>
            <Button
              mode={event.isRegistered ? 'outlined' : 'contained'}
              onPress={() => event.isRegistered ? handleUnregister(event.id) : handleRegister(event.id)}
              buttonColor={event.isRegistered ? undefined : theme.colors.primary}
              textColor={event.isRegistered ? theme.colors.primary : theme.colors.onPrimary}
              style={{ marginLeft: 8 }}
            >
              {event.isRegistered ? 'Unregister' : 'Register'}
            </Button>
          </View>
        </View>
      </Card.Content>
    </Card>
  );

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      {/* Header */}
      <View style={[styles.header, { backgroundColor: theme.colors.primary }]}>
        <Icon name="calendar" size={40} color={theme.colors.onPrimary} />
        <Text style={[styles.headerTitle, { color: theme.colors.onPrimary }]}>
          Temple Events
        </Text>
        <Text style={[styles.headerSubtitle, { color: theme.colors.onPrimary }]}>
          Discover and join spiritual events
        </Text>
      </View>

      {/* Search and Filters */}
      <View style={styles.searchSection}>
        <Searchbar
          placeholder="Search events..."
          onChangeText={setSearchQuery}
          value={searchQuery}
          style={styles.searchBar}
          iconColor={theme.colors.primary}
        />
        
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.categoriesContainer}
        >
          {categories.map((category) => (
            <TouchableOpacity
              key={category}
              onPress={() => setSelectedCategory(category === 'All' ? null : category)}
            >
              <Chip
                mode={selectedCategory === category || (selectedCategory === null && category === 'All') ? 'contained' : 'outlined'}
                textStyle={{
                  color: selectedCategory === category || (selectedCategory === null && category === 'All')
                    ? theme.colors.onPrimary
                    : theme.colors.primary
                }}
                style={{
                  marginRight: 8,
                  backgroundColor: selectedCategory === category || (selectedCategory === null && category === 'All')
                    ? theme.colors.primary
                    : 'transparent',
                }}
              >
                {category}
              </Chip>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Events List */}
      <ScrollView style={styles.eventsContainer}>
        {filteredEvents.length > 0 ? (
          filteredEvents.map(renderEvent)
        ) : (
          <View style={styles.emptyState}>
            <Icon name="calendar-remove" size={64} color={theme.colors.onSurfaceVariant} />
            <Text style={[styles.emptyStateTitle, { color: theme.colors.onSurface }]}>
              No events found
            </Text>
            <Text style={[styles.emptyStateSubtitle, { color: theme.colors.onSurfaceVariant }]}>
              Try adjusting your search or filters
            </Text>
          </View>
        )}
      </ScrollView>

      {/* Floating Action Button */}
      <FAB
        icon="plus"
        style={[styles.fab, { backgroundColor: theme.colors.primary }]}
        onPress={() => Alert.alert('Create Event', 'Event creation feature coming soon!')}
        color={theme.colors.onPrimary}
      />
    </View>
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
    minHeight: 120,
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
  searchSection: {
    padding: 16,
    backgroundColor: 'white',
  },
  searchBar: {
    marginBottom: 16,
    backgroundColor: '#F5F5F5',
  },
  categoriesContainer: {
    marginBottom: 8,
  },
  eventsContainer: {
    flex: 1,
    padding: 16,
  },
  eventCard: {
    marginBottom: 16,
  },
  eventImage: {
    height: 200,
  },
  eventHeader: {
    marginBottom: 12,
  },
  eventTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  eventDescription: {
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 16,
  },
  eventDetails: {
    marginBottom: 16,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  detailText: {
    fontSize: 14,
    marginLeft: 8,
  },
  eventHighlights: {
    marginBottom: 16,
  },
  highlightsTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
  },
  highlightsList: {
    gap: 4,
  },
  highlightItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  highlightText: {
    fontSize: 14,
    marginLeft: 8,
  },
  eventFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  participantInfo: {
    flex: 1,
    marginRight: 16,
  },
  participantText: {
    fontSize: 12,
    marginBottom: 4,
  },
  participantBar: {
    height: 4,
    backgroundColor: '#E0E0E0',
    borderRadius: 2,
    overflow: 'hidden',
  },
  participantFill: {
    height: '100%',
    borderRadius: 2,
  },
  eventActions: {
    alignItems: 'flex-end',
  },
  eventPrice: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 40,
  },
  emptyStateTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 16,
    marginBottom: 8,
  },
  emptyStateSubtitle: {
    fontSize: 16,
    textAlign: 'center',
    opacity: 0.7,
  },
  fab: {
    position: 'absolute',
    margin: 16,
    right: 0,
    bottom: 0,
  },
});

export default EventsScreen;
