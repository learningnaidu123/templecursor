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
  Divider,
} from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const SevasScreen = () => {
  const theme = useTheme();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'available' | 'booked'>('available');

  const availableSevas = [
    {
      id: 1,
      name: 'Abhishekam',
      description: 'Sacred bath ceremony for the deity. This is one of the most important rituals performed to honor the divine.',
      duration: '1 hour',
      donation: '₹501',
      category: 'Ritual',
      image: 'https://via.placeholder.com/300x200',
      available: true,
      nextSlot: 'Today 6:00 AM',
      benefits: ['Spiritual purification', 'Divine blessings', 'Family prosperity', 'Removal of obstacles'],
      requirements: ['Clean clothes', 'Punctuality', 'Devotional mindset'],
      instructions: 'Please arrive 15 minutes before the scheduled time. Wear traditional Indian attire.',
    },
    {
      id: 2,
      name: 'Archana',
      description: 'Recitation of 108 names of the deity with offerings. A powerful prayer ritual for personal and family well-being.',
      duration: '30 minutes',
      donation: '₹101',
      category: 'Prayer',
      image: 'https://via.placeholder.com/300x200',
      available: true,
      nextSlot: 'Today 7:00 AM',
      benefits: ['Mental peace', 'Fulfillment of desires', 'Protection from negative energies', 'Spiritual growth'],
      requirements: ['Devotional attitude', 'Clean hands', 'Respectful behavior'],
      instructions: 'Maintain silence during the ritual. Follow the priest\'s guidance.',
    },
    {
      id: 3,
      name: 'Homa',
      description: 'Sacred fire ceremony for purification and spiritual advancement. A powerful ritual for overall well-being.',
      duration: '2 hours',
      donation: '₹1001',
      category: 'Ritual',
      image: 'https://via.placeholder.com/300x200',
      available: false,
      nextSlot: 'Tomorrow 5:00 AM',
      benefits: ['Complete purification', 'Spiritual advancement', 'Removal of karmic debts', 'Divine protection'],
      requirements: ['Fasting from previous night', 'White clothes', 'Complete devotion'],
      instructions: 'Fasting required from 8 PM previous day. Wear white clothes.',
    },
    {
      id: 4,
      name: 'Bhajan Session',
      description: 'Group devotional singing session. Join the community in praising the divine through music and song.',
      duration: '1.5 hours',
      donation: '₹51',
      category: 'Cultural',
      image: 'https://via.placeholder.com/300x200',
      available: true,
      nextSlot: 'Today 6:00 PM',
      benefits: ['Community bonding', 'Musical therapy', 'Spiritual upliftment', 'Stress relief'],
      requirements: ['Musical interest', 'Community spirit', 'Respectful participation'],
      instructions: 'All are welcome. No prior musical experience required.',
    },
    {
      id: 5,
      name: 'Prasad Distribution',
      description: 'Help in distributing blessed food to devotees. A service-oriented seva for community welfare.',
      duration: '2 hours',
      donation: '₹201',
      category: 'Service',
      image: 'https://via.placeholder.com/300x200',
      available: true,
      nextSlot: 'Today 8:00 AM',
      benefits: ['Service to community', 'Spiritual merit', 'Humility development', 'Divine grace'],
      requirements: ['Service attitude', 'Cleanliness', 'Patience'],
      instructions: 'Wear clean clothes. Be patient and respectful with devotees.',
    },
  ];

  const bookedSevas = [
    {
      id: 2,
      name: 'Archana',
      date: 'July 25, 2024',
      time: '7:00 AM',
      status: 'Confirmed',
      donation: '₹101',
      bookingId: 'BK001234',
    },
    {
      id: 4,
      name: 'Bhajan Session',
      date: 'July 26, 2024',
      time: '6:00 PM',
      status: 'Confirmed',
      donation: '₹51',
      bookingId: 'BK001235',
    },
  ];

  const categories = ['All', 'Ritual', 'Prayer', 'Cultural', 'Service'];

  const filteredSevas = availableSevas.filter(seva => {
    const matchesSearch = seva.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         seva.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === null || selectedCategory === 'All' || seva.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleBookSeva = (sevaId: number) => {
    Alert.alert('Book Seva', 'Seva booking successful! You will receive a confirmation shortly.');
  };

  const handleCancelSeva = (bookingId: string) => {
    Alert.alert('Cancel Seva', 'Are you sure you want to cancel this seva?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Cancel Seva', style: 'destructive', onPress: () => Alert.alert('Cancelled', 'Seva cancelled successfully') },
    ]);
  };

  const renderSeva = (seva: any) => (
    <Card key={seva.id} style={styles.sevaCard}>
      <Card.Cover source={{ uri: seva.image }} style={styles.sevaImage} />
      <Card.Content>
        <View style={styles.sevaHeader}>
          <Chip
            mode="outlined"
            textStyle={{ color: theme.colors.primary }}
            style={{ alignSelf: 'flex-start', marginBottom: 8 }}
          >
            {seva.category}
          </Chip>
          <Text style={[styles.sevaName, { color: theme.colors.onSurface }]}>
            {seva.name}
          </Text>
        </View>

        <Text style={[styles.sevaDescription, { color: theme.colors.onSurfaceVariant }]}>
          {seva.description}
        </Text>

        <View style={styles.sevaDetails}>
          <View style={styles.detailItem}>
            <Icon name="clock" size={16} color={theme.colors.onSurfaceVariant} />
            <Text style={[styles.detailText, { color: theme.colors.onSurfaceVariant }]}>
              Duration: {seva.duration}
            </Text>
          </View>
          <View style={styles.detailItem}>
            <Icon name="calendar" size={16} color={theme.colors.onSurfaceVariant} />
            <Text style={[styles.detailText, { color: theme.colors.onSurfaceVariant }]}>
              Next Slot: {seva.nextSlot}
            </Text>
          </View>
        </View>

        <View style={styles.sevaBenefits}>
          <Text style={[styles.benefitsTitle, { color: theme.colors.onSurface }]}>
            Benefits:
          </Text>
          <View style={styles.benefitsList}>
            {seva.benefits.map((benefit, index) => (
              <View key={index} style={styles.benefitItem}>
                <Icon name="check-circle" size={16} color={theme.colors.success} />
                <Text style={[styles.benefitText, { color: theme.colors.onSurfaceVariant }]}>
                  {benefit}
                </Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.sevaRequirements}>
          <Text style={[styles.requirementsTitle, { color: theme.colors.onSurface }]}>
            Requirements:
          </Text>
          <View style={styles.requirementsList}>
            {seva.requirements.map((requirement, index) => (
              <View key={index} style={styles.requirementItem}>
                <Icon name="information" size={16} color={theme.colors.info} />
                <Text style={[styles.requirementText, { color: theme.colors.onSurfaceVariant }]}>
                  {requirement}
                </Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.sevaInstructions}>
          <Text style={[styles.instructionsTitle, { color: theme.colors.onSurface }]}>
            Instructions:
          </Text>
          <Text style={[styles.instructionsText, { color: theme.colors.onSurfaceVariant }]}>
            {seva.instructions}
          </Text>
        </View>

        <View style={styles.sevaFooter}>
          <View style={styles.sevaInfo}>
            <Text style={[styles.sevaPrice, { color: theme.colors.primary }]}>
              {seva.donation}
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
          {seva.available && (
            <Button
              mode="contained"
              onPress={() => handleBookSeva(seva.id)}
              buttonColor={theme.colors.primary}
            >
              Book Seva
            </Button>
          )}
        </View>
      </Card.Content>
    </Card>
  );

  const renderBookedSeva = (seva: any) => (
    <Card key={seva.bookingId} style={styles.bookedSevaCard}>
      <Card.Content>
        <View style={styles.bookedSevaHeader}>
          <View style={styles.bookedSevaInfo}>
            <Text style={[styles.bookedSevaName, { color: theme.colors.onSurface }]}>
              {seva.name}
            </Text>
            <Text style={[styles.bookedSevaDate, { color: theme.colors.onSurfaceVariant }]}>
              {seva.date} at {seva.time}
            </Text>
            <Text style={[styles.bookedSevaId, { color: theme.colors.onSurfaceVariant }]}>
              Booking ID: {seva.bookingId}
            </Text>
          </View>
          <Chip
            mode="contained"
            textStyle={{ color: theme.colors.onSuccess }}
            style={{ backgroundColor: theme.colors.successContainer }}
          >
            {seva.status}
          </Chip>
        </View>

        <Divider style={{ marginVertical: 12 }} />

        <View style={styles.bookedSevaFooter}>
          <Text style={[styles.bookedSevaPrice, { color: theme.colors.primary }]}>
            {seva.donation}
          </Text>
          <Button
            mode="outlined"
            onPress={() => handleCancelSeva(seva.bookingId)}
            textColor={theme.colors.error}
            style={{ borderColor: theme.colors.error }}
          >
            Cancel
          </Button>
        </View>
      </Card.Content>
    </Card>
  );

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      {/* Header */}
      <View style={[styles.header, { backgroundColor: theme.colors.primary }]}>
        <Icon name="hands-praying" size={40} color={theme.colors.onPrimary} />
        <Text style={[styles.headerTitle, { color: theme.colors.onPrimary }]}>
          Temple Sevas
        </Text>
        <Text style={[styles.headerSubtitle, { color: theme.colors.onPrimary }]}>
          Book and manage your spiritual services
        </Text>
      </View>

      {/* View Mode Toggle */}
      <View style={styles.viewToggle}>
        <Button
          mode={viewMode === 'available' ? 'contained' : 'outlined'}
          onPress={() => setViewMode('available')}
          buttonColor={viewMode === 'available' ? theme.colors.primary : undefined}
          textColor={viewMode === 'available' ? theme.colors.onPrimary : theme.colors.primary}
          style={{ flex: 1, marginRight: 8 }}
        >
          Available Sevas
        </Button>
        <Button
          mode={viewMode === 'booked' ? 'contained' : 'outlined'}
          onPress={() => setViewMode('booked')}
          buttonColor={viewMode === 'booked' ? theme.colors.primary : undefined}
          textColor={viewMode === 'booked' ? theme.colors.onPrimary : theme.colors.primary}
          style={{ flex: 1, marginLeft: 8 }}
        >
          My Bookings
        </Button>
      </View>

      {viewMode === 'available' ? (
        <>
          {/* Search and Filters */}
          <View style={styles.searchSection}>
            <Searchbar
              placeholder="Search sevas..."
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

          {/* Sevas List */}
          <ScrollView style={styles.sevasContainer}>
            {filteredSevas.length > 0 ? (
              filteredSevas.map(renderSeva)
            ) : (
              <View style={styles.emptyState}>
                <Icon name="hands-praying-off" size={64} color={theme.colors.onSurfaceVariant} />
                <Text style={[styles.emptyStateTitle, { color: theme.colors.onSurface }]}>
                  No sevas found
                </Text>
                <Text style={[styles.emptyStateSubtitle, { color: theme.colors.onSurfaceVariant }]}>
                  Try adjusting your search or filters
                </Text>
              </View>
            )}
          </ScrollView>
        </>
      ) : (
        /* Booked Sevas List */
        <ScrollView style={styles.bookedSevasContainer}>
          {bookedSevas.length > 0 ? (
            bookedSevas.map(renderBookedSeva)
          ) : (
            <View style={styles.emptyState}>
              <Icon name="calendar-blank" size={64} color={theme.colors.onSurfaceVariant} />
              <Text style={[styles.emptyStateTitle, { color: theme.colors.onSurface }]}>
                No booked sevas
              </Text>
              <Text style={[styles.emptyStateSubtitle, { color: theme.colors.onSurfaceVariant }]}>
                Book a seva to see your bookings here
              </Text>
            </View>
          )}
        </ScrollView>
      )}

      {/* Floating Action Button */}
      <FAB
        icon="plus"
        style={[styles.fab, { backgroundColor: theme.colors.primary }]}
        onPress={() => Alert.alert('Request Seva', 'Custom seva request feature coming soon!')}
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
  viewToggle: {
    flexDirection: 'row',
    padding: 16,
    backgroundColor: 'white',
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
  sevasContainer: {
    flex: 1,
    padding: 16,
  },
  bookedSevasContainer: {
    flex: 1,
    padding: 16,
  },
  sevaCard: {
    marginBottom: 16,
  },
  sevaImage: {
    height: 200,
  },
  sevaHeader: {
    marginBottom: 12,
  },
  sevaName: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  sevaDescription: {
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 16,
  },
  sevaDetails: {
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
  sevaBenefits: {
    marginBottom: 16,
  },
  benefitsTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
  },
  benefitsList: {
    gap: 4,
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
  sevaRequirements: {
    marginBottom: 16,
  },
  requirementsTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
  },
  requirementsList: {
    gap: 4,
  },
  requirementItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  requirementText: {
    fontSize: 14,
    marginLeft: 8,
  },
  sevaInstructions: {
    marginBottom: 16,
  },
  instructionsTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
  },
  instructionsText: {
    fontSize: 14,
    lineHeight: 20,
  },
  sevaFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sevaInfo: {
    alignItems: 'flex-start',
  },
  sevaPrice: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  bookedSevaCard: {
    marginBottom: 12,
  },
  bookedSevaHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  bookedSevaInfo: {
    flex: 1,
  },
  bookedSevaName: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 4,
  },
  bookedSevaDate: {
    fontSize: 14,
    marginBottom: 2,
  },
  bookedSevaId: {
    fontSize: 12,
    opacity: 0.7,
  },
  bookedSevaFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  bookedSevaPrice: {
    fontSize: 16,
    fontWeight: '600',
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

export default SevasScreen;
