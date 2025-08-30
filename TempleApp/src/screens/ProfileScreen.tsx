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
  TextInput,
  Chip,
  useTheme,
  Avatar,
  Divider,
  IconButton,
} from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const ProfileScreen = () => {
  const theme = useTheme();
  const [isEditing, setIsEditing] = useState(false);
  const [profileData, setProfileData] = useState({
    firstName: 'Priya',
    lastName: 'Sharma',
    email: 'priya.sharma@email.com',
    phone: '+91 98765 43210',
    dateOfBirth: '15 March 1990',
    gender: 'Female',
    address: {
      street: '123 Temple Road',
      city: 'Kochi',
      state: 'Kerala',
      pincode: '682001',
    },
    bio: 'Devoted follower of Lord Shankaranarayan. Love practicing meditation and participating in temple activities.',
    skills: ['Meditation', 'Bhajan Singing', 'Sanskrit', 'Cooking'],
    hobbies: ['Reading Spiritual Books', 'Gardening', 'Yoga', 'Classical Music'],
  });

  const userPosts = [
    {
      id: 1,
      content: 'Just completed my morning meditation. The peace I feel is indescribable. 🙏✨',
      media: 'https://via.placeholder.com/300x200',
      likes: 24,
      comments: 8,
      timestamp: '2 hours ago',
    },
    {
      id: 2,
      content: 'Beautiful bhajan session at the temple today. The divine atmosphere was truly uplifting! 🎵🕉️',
      media: null,
      likes: 18,
      comments: 12,
      timestamp: '1 day ago',
    },
    {
      id: 3,
      content: 'Sharing a beautiful quote from the Bhagavad Gita that resonated with me today.',
      media: null,
      likes: 31,
      comments: 15,
      timestamp: '3 days ago',
    },
  ];

  const handleSaveProfile = () => {
    setIsEditing(false);
    Alert.alert('Success', 'Profile updated successfully!');
  };

  const addSkill = () => {
    Alert.prompt('Add Skill', 'Enter a new skill:', (skill) => {
      if (skill && skill.trim()) {
        setProfileData(prev => ({
          ...prev,
          skills: [...prev.skills, skill.trim()],
        }));
      }
    });
  };

  const removeSkill = (index: number) => {
    setProfileData(prev => ({
      ...prev,
      skills: prev.skills.filter((_, i) => i !== index),
    }));
  };

  const addHobby = () => {
    Alert.prompt('Add Hobby', 'Enter a new hobby:', (hobby) => {
      if (hobby && hobby.trim()) {
        setProfileData(prev => ({
          ...prev,
          hobbies: [...prev.hobbies, hobby.trim()],
        }));
      }
    });
  };

  const removeHobby = (index: number) => {
    setProfileData(prev => ({
      ...prev,
      hobbies: prev.hobbies.filter((_, i) => i !== index),
    }));
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      {/* Profile Header */}
      <View style={[styles.profileHeader, { backgroundColor: theme.colors.primary }]}>
        <View style={styles.headerContent}>
          <Avatar.Image size={100} source={{ uri: 'https://via.placeholder.com/100' }} />
          <View style={styles.headerInfo}>
            <Text style={[styles.headerName, { color: theme.colors.onPrimary }]}>
              {profileData.firstName} {profileData.lastName}
            </Text>
            <Text style={[styles.headerEmail, { color: theme.colors.onPrimary }]}>
              {profileData.email}
            </Text>
            <Text style={[styles.headerLocation, { color: theme.colors.onPrimary }]}>
              {profileData.address.city}, {profileData.address.state}
            </Text>
          </View>
        </View>
      </View>

      {/* Profile Actions */}
      <View style={styles.profileActions}>
        <Button
          mode={isEditing ? 'contained' : 'outlined'}
          onPress={() => setIsEditing(!isEditing)}
          buttonColor={isEditing ? theme.colors.secondary : undefined}
          textColor={isEditing ? theme.colors.onSecondary : theme.colors.primary}
          style={{ flex: 1, marginRight: 8 }}
        >
          {isEditing ? 'Cancel' : 'Edit Profile'}
        </Button>
        {isEditing && (
          <Button
            mode="contained"
            onPress={handleSaveProfile}
            buttonColor={theme.colors.primary}
            style={{ flex: 1, marginLeft: 8 }}
          >
            Save
          </Button>
        )}
      </View>

      {/* Personal Information */}
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: theme.colors.onBackground }]}>
          Personal Information
        </Text>
        <Card style={styles.infoCard}>
          <Card.Content>
            <View style={styles.infoRow}>
              <Text style={[styles.infoLabel, { color: theme.colors.onSurfaceVariant }]}>
                First Name
              </Text>
              {isEditing ? (
                <TextInput
                  mode="outlined"
                  value={profileData.firstName}
                  onChangeText={(text) => setProfileData(prev => ({ ...prev, firstName: text }))}
                  style={{ flex: 1 }}
                  outlineColor={theme.colors.outline}
                  activeOutlineColor={theme.colors.primary}
                />
              ) : (
                <Text style={[styles.infoValue, { color: theme.colors.onSurface }]}>
                  {profileData.firstName}
                </Text>
              )}
            </View>

            <View style={styles.infoRow}>
              <Text style={[styles.infoLabel, { color: theme.colors.onSurfaceVariant }]}>
                Last Name
              </Text>
              {isEditing ? (
                <TextInput
                  mode="outlined"
                  value={profileData.lastName}
                  onChangeText={(text) => setProfileData(prev => ({ ...prev, lastName: text }))}
                  style={{ flex: 1 }}
                  outlineColor={theme.colors.outline}
                  activeOutlineColor={theme.colors.primary}
                />
              ) : (
                <Text style={[styles.infoValue, { color: theme.colors.onSurface }]}>
                  {profileData.lastName}
                </Text>
              )}
            </View>

            <View style={styles.infoRow}>
              <Text style={[styles.infoLabel, { color: theme.colors.onSurfaceVariant }]}>
                Email
              </Text>
              {isEditing ? (
                <TextInput
                  mode="outlined"
                  value={profileData.email}
                  onChangeText={(text) => setProfileData(prev => ({ ...prev, email: text }))}
                  style={{ flex: 1 }}
                  keyboardType="email-address"
                  outlineColor={theme.colors.outline}
                  activeOutlineColor={theme.colors.primary}
                />
              ) : (
                <Text style={[styles.infoValue, { color: theme.colors.onSurface }]}>
                  {profileData.email}
                </Text>
              )}
            </View>

            <View style={styles.infoRow}>
              <Text style={[styles.infoLabel, { color: theme.colors.onSurfaceVariant }]}>
                Phone
              </Text>
              {isEditing ? (
                <TextInput
                  mode="outlined"
                  value={profileData.phone}
                  onChangeText={(text) => setProfileData(prev => ({ ...prev, phone: text }))}
                  style={{ flex: 1 }}
                  keyboardType="phone-pad"
                  outlineColor={theme.colors.outline}
                  activeOutlineColor={theme.colors.primary}
                />
              ) : (
                <Text style={[styles.infoValue, { color: theme.colors.onSurface }]}>
                  {profileData.phone}
                </Text>
              )}
            </View>

            <View style={styles.infoRow}>
              <Text style={[styles.infoLabel, { color: theme.colors.onSurfaceVariant }]}>
                Date of Birth
              </Text>
              <Text style={[styles.infoValue, { color: theme.colors.onSurface }]}>
                {profileData.dateOfBirth}
              </Text>
            </View>

            <View style={styles.infoRow}>
              <Text style={[styles.infoLabel, { color: theme.colors.onSurfaceVariant }]}>
                Gender
              </Text>
              <Text style={[styles.infoValue, { color: theme.colors.onSurface }]}>
                {profileData.gender}
              </Text>
            </View>
          </Card.Content>
        </Card>
      </View>

      {/* Address */}
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: theme.colors.onBackground }]}>
          Address
        </Text>
        <Card style={styles.infoCard}>
          <Card.Content>
            <View style={styles.infoRow}>
              <Text style={[styles.infoLabel, { color: theme.colors.onSurfaceVariant }]}>
                Street
              </Text>
              {isEditing ? (
                <TextInput
                  mode="outlined"
                  value={profileData.address.street}
                  onChangeText={(text) => setProfileData(prev => ({
                    ...prev,
                    address: { ...prev.address, street: text }
                  }))}
                  style={{ flex: 1 }}
                  outlineColor={theme.colors.outline}
                  activeOutlineColor={theme.colors.primary}
                />
              ) : (
                <Text style={[styles.infoValue, { color: theme.colors.onSurface }]}>
                  {profileData.address.street}
                </Text>
              )}
            </View>

            <View style={styles.infoRow}>
              <Text style={[styles.infoLabel, { color: theme.colors.onSurfaceVariant }]}>
                City
              </Text>
              {isEditing ? (
                <TextInput
                  mode="outlined"
                  value={profileData.address.city}
                  onChangeText={(text) => setProfileData(prev => ({
                    ...prev,
                    address: { ...prev.address, city: text }
                  }))}
                  style={{ flex: 1 }}
                  outlineColor={theme.colors.outline}
                  activeOutlineColor={theme.colors.primary}
                />
              ) : (
                <Text style={[styles.infoValue, { color: theme.colors.onSurface }]}>
                  {profileData.address.city}
                </Text>
              )}
            </View>

            <View style={styles.infoRow}>
              <Text style={[styles.infoLabel, { color: theme.colors.onSurfaceVariant }]}>
                State
              </Text>
              {isEditing ? (
                <TextInput
                  mode="outlined"
                  value={profileData.address.state}
                  onChangeText={(text) => setProfileData(prev => ({
                    ...prev,
                    address: { ...prev.address, state: text }
                  }))}
                  style={{ flex: 1 }}
                  outlineColor={theme.colors.outline}
                  activeOutlineColor={theme.colors.primary}
                />
              ) : (
                <Text style={[styles.infoValue, { color: theme.colors.onSurface }]}>
                  {profileData.address.state}
                </Text>
              )}
            </View>

            <View style={styles.infoRow}>
              <Text style={[styles.infoLabel, { color: theme.colors.onSurfaceVariant }]}>
                Pincode
              </Text>
              {isEditing ? (
                <TextInput
                  mode="outlined"
                  value={profileData.address.pincode}
                  onChangeText={(text) => setProfileData(prev => ({
                    ...prev,
                    address: { ...prev.address, pincode: text }
                  }))}
                  style={{ flex: 1 }}
                  keyboardType="numeric"
                  outlineColor={theme.colors.outline}
                  activeOutlineColor={theme.colors.primary}
                />
              ) : (
                <Text style={[styles.infoValue, { color: theme.colors.onSurface }]}>
                  {profileData.address.pincode}
                </Text>
              )}
            </View>
          </Card.Content>
        </Card>
      </View>

      {/* Bio */}
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: theme.colors.onBackground }]}>
          Bio
        </Text>
        <Card style={styles.infoCard}>
          <Card.Content>
            {isEditing ? (
              <TextInput
                mode="outlined"
                value={profileData.bio}
                onChangeText={(text) => setProfileData(prev => ({ ...prev, bio: text }))}
                multiline
                numberOfLines={4}
                outlineColor={theme.colors.outline}
                activeOutlineColor={theme.colors.primary}
              />
            ) : (
              <Text style={[styles.bioText, { color: theme.colors.onSurface }]}>
                {profileData.bio}
              </Text>
            )}
          </Card.Content>
        </Card>
      </View>

      {/* Skills */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: theme.colors.onBackground }]}>
            Skills
          </Text>
          {isEditing && (
            <Button
              mode="outlined"
              onPress={addSkill}
              textColor={theme.colors.primary}
              icon="plus"
            >
              Add
            </Button>
          )}
        </View>
        <Card style={styles.infoCard}>
          <Card.Content>
            <View style={styles.chipsContainer}>
              {profileData.skills.map((skill, index) => (
                <View key={index} style={styles.chipWrapper}>
                  <Chip
                    mode="outlined"
                    textStyle={{ color: theme.colors.primary }}
                    style={{ marginRight: 8, marginBottom: 8 }}
                  >
                    {skill}
                  </Chip>
                  {isEditing && (
                    <IconButton
                      icon="close"
                      size={16}
                      onPress={() => removeSkill(index)}
                      iconColor={theme.colors.error}
                      style={styles.removeButton}
                    />
                  )}
                </View>
              ))}
            </View>
          </Card.Content>
        </Card>
      </View>

      {/* Hobbies */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: theme.colors.onBackground }]}>
            Hobbies
          </Text>
          {isEditing && (
            <Button
              mode="outlined"
              onPress={addHobby}
              textColor={theme.colors.primary}
              icon="plus"
            >
              Add
            </Button>
          )}
        </View>
        <Card style={styles.infoCard}>
          <Card.Content>
            <View style={styles.chipsContainer}>
              {profileData.hobbies.map((hobby, index) => (
                <View key={index} style={styles.chipWrapper}>
                  <Chip
                    mode="outlined"
                    textStyle={{ color: theme.colors.secondary }}
                    style={{ marginRight: 8, marginBottom: 8 }}
                  >
                    {hobby}
                  </Chip>
                  {isEditing && (
                    <IconButton
                      icon="close"
                      size={16}
                      onPress={() => removeHobby(index)}
                      iconColor={theme.colors.error}
                      style={styles.removeButton}
                    />
                  )}
                </View>
              ))}
            </View>
          </Card.Content>
        </Card>
      </View>

      {/* Posts */}
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: theme.colors.onBackground }]}>
          My Posts
        </Text>
        {userPosts.map((post) => (
          <Card key={post.id} style={styles.postCard}>
            <Card.Content>
              <View style={styles.postHeader}>
                <Avatar.Image size={40} source={{ uri: 'https://via.placeholder.com/50' }} />
                <View style={styles.postInfo}>
                  <Text style={[styles.postAuthor, { color: theme.colors.onSurface }]}>
                    {profileData.firstName} {profileData.lastName}
                  </Text>
                  <Text style={[styles.postTime, { color: theme.colors.onSurfaceVariant }]}>
                    {post.timestamp}
                  </Text>
                </View>
              </View>
              
              <Text style={[styles.postContent, { color: theme.colors.onSurface }]}>
                {post.content}
              </Text>

              {post.media && (
                <Image
                  source={{ uri: post.media }}
                  style={styles.postMedia}
                  resizeMode="cover"
                />
              )}

              <View style={styles.postStats}>
                <View style={styles.postStat}>
                  <Icon name="heart" size={16} color={theme.colors.error} />
                  <Text style={[styles.postStatText, { color: theme.colors.onSurfaceVariant }]}>
                    {post.likes}
                  </Text>
                </View>
                <View style={styles.postStat}>
                  <Icon name="comment" size={16} color={theme.colors.onSurfaceVariant} />
                  <Text style={[styles.postStatText, { color: theme.colors.onSurfaceVariant }]}>
                    {post.comments}
                  </Text>
                </View>
              </View>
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
  profileHeader: {
    padding: 20,
    minHeight: 200,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerInfo: {
    marginLeft: 20,
    flex: 1,
  },
  headerName: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  headerEmail: {
    fontSize: 16,
    marginBottom: 4,
    opacity: 0.9,
  },
  headerLocation: {
    fontSize: 14,
    opacity: 0.8,
  },
  profileActions: {
    flexDirection: 'row',
    padding: 16,
    gap: 12,
  },
  section: {
    padding: 16,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  infoCard: {
    marginBottom: 8,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  infoLabel: {
    fontSize: 16,
    fontWeight: '600',
    width: 100,
  },
  infoValue: {
    fontSize: 16,
    flex: 1,
  },
  bioText: {
    fontSize: 16,
    lineHeight: 24,
  },
  chipsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  chipWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  removeButton: {
    margin: 0,
    padding: 0,
  },
  postCard: {
    marginBottom: 12,
  },
  postHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  postInfo: {
    marginLeft: 12,
    flex: 1,
  },
  postAuthor: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 2,
  },
  postTime: {
    fontSize: 12,
  },
  postContent: {
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 12,
  },
  postMedia: {
    width: '100%',
    height: 200,
    borderRadius: 8,
    marginBottom: 12,
  },
  postStats: {
    flexDirection: 'row',
    gap: 16,
  },
  postStat: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  postStatText: {
    fontSize: 14,
  },
});

export default ProfileScreen;
