import React from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Switch,
  Alert,
} from 'react-native';
import {
  Text,
  Card,
  List,
  Avatar,
  Divider,
  useTheme,
  Button,
} from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const SettingsScreen = () => {
  const theme = useTheme();
  const navigation = useNavigation();

  const userProfile = {
    name: 'Priya Sharma',
    email: 'priya.sharma@email.com',
    phone: '+91 98765 43210',
    avatar: 'https://via.placeholder.com/100',
    memberSince: '2020',
    totalPosts: 45,
    totalLikes: 234,
    meditationRounds: 156,
    sevasCompleted: 12,
  };

  const settingsSections = [
    {
      title: 'Profile & Account',
      items: [
        {
          icon: 'account',
          title: 'My Profile',
          subtitle: 'View and edit your profile information',
          onPress: () => navigation.navigate('Profile' as never),
          type: 'navigation',
        },
        {
          icon: 'calendar',
          title: 'My Events',
          subtitle: 'View your registered events',
          onPress: () => navigation.navigate('Events' as never),
          type: 'navigation',
        },
        {
          icon: 'hands-praying',
          title: 'My Sevas',
          subtitle: 'View your booked sevas',
          onPress: () => navigation.navigate('Sevas' as never),
          type: 'navigation',
        },
        {
          icon: 'bookmark',
          title: 'Saved Posts',
          subtitle: 'View your saved community posts',
          onPress: () => navigation.navigate('SavedPosts' as never),
          type: 'navigation',
        },
      ],
    },
    {
      title: 'Notifications',
      items: [
        {
          icon: 'bell',
          title: 'Push Notifications',
          subtitle: 'Receive notifications on your device',
          type: 'switch',
          value: true,
          onValueChange: (value: boolean) => Alert.alert('Notifications', `Push notifications ${value ? 'enabled' : 'disabled'}`),
        },
        {
          icon: 'email',
          title: 'Email Notifications',
          subtitle: 'Receive notifications via email',
          type: 'switch',
          value: false,
          onValueChange: (value: boolean) => Alert.alert('Notifications', `Email notifications ${value ? 'enabled' : 'disabled'}`),
        },
        {
          icon: 'message',
          title: 'SMS Notifications',
          subtitle: 'Receive notifications via SMS',
          type: 'switch',
          value: true,
          onValueChange: (value: boolean) => Alert.alert('Notifications', `SMS notifications ${value ? 'enabled' : 'disabled'}`),
        },
      ],
    },
    {
      title: 'Privacy & Security',
      items: [
        {
          icon: 'eye',
          title: 'Profile Visibility',
          subtitle: 'Control who can see your profile',
          type: 'navigation',
          onPress: () => Alert.alert('Privacy', 'Profile visibility settings'),
        },
        {
          icon: 'lock',
          title: 'Change Password',
          subtitle: 'Update your account password',
          type: 'navigation',
          onPress: () => Alert.alert('Security', 'Change password'),
        },
        {
          icon: 'shield',
          title: 'Two-Factor Authentication',
          subtitle: 'Add an extra layer of security',
          type: 'switch',
          value: false,
          onValueChange: (value: boolean) => Alert.alert('Security', `2FA ${value ? 'enabled' : 'disabled'}`),
        },
      ],
    },
    {
      title: 'Support & Feedback',
      items: [
        {
          icon: 'help-circle',
          title: 'Help & Support',
          subtitle: 'Get help with using the app',
          type: 'navigation',
          onPress: () => Alert.alert('Support', 'Help and support options'),
        },
        {
          icon: 'message-text',
          title: 'Send Feedback',
          subtitle: 'Share your thoughts and suggestions',
          onPress: () => navigation.navigate('Feedback' as never),
          type: 'navigation',
        },
        {
          icon: 'bug',
          title: 'Report a Bug',
          subtitle: 'Report any issues you encounter',
          type: 'navigation',
          onPress: () => Alert.alert('Bug Report', 'Report a bug'),
        },
      ],
    },
    {
      title: 'App & Data',
      items: [
        {
          icon: 'information',
          title: 'About App',
          subtitle: 'App version and information',
          type: 'navigation',
          onPress: () => Alert.alert('About', 'Temple App v1.0.0'),
        },
        {
          icon: 'download',
          title: 'Check for Updates',
          subtitle: 'Check for app updates',
          type: 'navigation',
          onPress: () => Alert.alert('Updates', 'Checking for updates...'),
        },
        {
          icon: 'database',
          title: 'Clear Cache',
          subtitle: 'Clear app cache and data',
          type: 'navigation',
          onPress: () => Alert.alert('Cache', 'Cache cleared successfully'),
        },
      ],
    },
  ];

  const renderSettingItem = (item: any) => {
    if (item.type === 'switch') {
      return (
        <List.Item
          key={item.title}
          title={item.title}
          description={item.subtitle}
          left={(props) => <List.Icon {...props} icon={item.icon} />}
          right={() => (
            <Switch
              value={item.value}
              onValueChange={item.onValueChange}
              trackColor={{ false: theme.colors.outline, true: theme.colors.primary }}
              thumbColor={item.value ? theme.colors.onPrimary : theme.colors.onSurface}
            />
          )}
          titleStyle={{ color: theme.colors.onSurface }}
          descriptionStyle={{ color: theme.colors.onSurfaceVariant }}
        />
      );
    }

    return (
      <List.Item
        key={item.title}
        title={item.title}
        description={item.subtitle}
        left={(props) => <List.Icon {...props} icon={item.icon} />}
        right={(props) => <List.Icon {...props} icon="chevron-right" />}
        onPress={item.onPress}
        titleStyle={{ color: theme.colors.onSurface }}
        descriptionStyle={{ color: theme.colors.onSurfaceVariant }}
      />
    );
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      {/* Header */}
      <View style={[styles.header, { backgroundColor: theme.colors.primary }]}>
        <Icon name="cog" size={40} color={theme.colors.onPrimary} />
        <Text style={[styles.headerTitle, { color: theme.colors.onPrimary }]}>
          Settings
        </Text>
        <Text style={[styles.headerSubtitle, { color: theme.colors.onPrimary }]}>
          Manage your account and preferences
        </Text>
      </View>

      {/* Profile Summary */}
      <View style={styles.section}>
        <Card style={styles.profileCard}>
          <Card.Content>
            <View style={styles.profileHeader}>
              <Avatar.Image size={80} source={{ uri: userProfile.avatar }} />
              <View style={styles.profileInfo}>
                <Text style={[styles.profileName, { color: theme.colors.onSurface }]}>
                  {userProfile.name}
                </Text>
                <Text style={[styles.profileEmail, { color: theme.colors.onSurfaceVariant }]}>
                  {userProfile.email}
                </Text>
                <Text style={[styles.profilePhone, { color: theme.colors.onSurfaceVariant }]}>
                  {userProfile.phone}
                </Text>
                <Text style={[styles.profileMemberSince, { color: theme.colors.onSurfaceVariant }]}>
                  Member since {userProfile.memberSince}
                </Text>
              </View>
            </View>

            <Divider style={{ marginVertical: 16 }} />

            <View style={styles.profileStats}>
              <View style={styles.statItem}>
                <Text style={[styles.statValue, { color: theme.colors.primary }]}>
                  {userProfile.totalPosts}
                </Text>
                <Text style={[styles.statLabel, { color: theme.colors.onSurfaceVariant }]}>
                  Posts
                </Text>
              </View>
              <View style={styles.statItem}>
                <Text style={[styles.statValue, { color: theme.colors.secondary }]}>
                  {userProfile.totalLikes}
                </Text>
                <Text style={[styles.statLabel, { color: theme.colors.onSurfaceVariant }]}>
                  Likes
                </Text>
              </View>
              <View style={styles.statItem}>
                <Text style={[styles.statValue, { color: theme.colors.tertiary }]}>
                  {userProfile.meditationRounds}
                </Text>
                <Text style={[styles.statLabel, { color: theme.colors.onSurfaceVariant }]}>
                  Rounds
                </Text>
              </View>
              <View style={styles.statItem}>
                <Text style={[styles.statValue, { color: theme.colors.success }]}>
                  {userProfile.sevasCompleted}
                </Text>
                <Text style={[styles.statLabel, { color: theme.colors.onSurfaceVariant }]}>
                  Sevas
                </Text>
              </View>
            </View>

            <Button
              mode="contained"
              onPress={() => navigation.navigate('Profile' as never)}
              buttonColor={theme.colors.primary}
              style={{ marginTop: 16 }}
            >
              Edit Profile
            </Button>
          </Card.Content>
        </Card>
      </View>

      {/* Settings Sections */}
      {settingsSections.map((section) => (
        <View key={section.title} style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.colors.onBackground }]}>
            {section.title}
          </Text>
          <Card style={styles.settingsCard}>
            {section.items.map((item, index) => (
              <View key={item.title}>
                {renderSettingItem(item)}
                {index < section.items.length - 1 && (
                  <Divider style={{ marginHorizontal: 16 }} />
                )}
              </View>
            ))}
          </Card>
        </View>
      ))}

      {/* Logout Section */}
      <View style={styles.section}>
        <Card style={styles.logoutCard}>
          <Card.Content>
            <Button
              mode="outlined"
              onPress={() => Alert.alert('Logout', 'Are you sure you want to logout?', [
                { text: 'Cancel', style: 'cancel' },
                { text: 'Logout', style: 'destructive', onPress: () => Alert.alert('Logged out') },
              ])}
              textColor={theme.colors.error}
              style={{ borderColor: theme.colors.error }}
            >
              Logout
            </Button>
          </Card.Content>
        </Card>
      </View>

      {/* App Version */}
      <View style={styles.versionContainer}>
        <Text style={[styles.versionText, { color: theme.colors.onSurfaceVariant }]}>
          Temple App v1.0.0
        </Text>
        <Text style={[styles.versionText, { color: theme.colors.onSurfaceVariant }]}>
          © 2024 Thayil Sree Shankaranarayan Temple
        </Text>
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
  section: {
    padding: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 12,
  },
  profileCard: {
    marginBottom: 8,
  },
  profileHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  profileInfo: {
    marginLeft: 16,
    flex: 1,
  },
  profileName: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  profileEmail: {
    fontSize: 14,
    marginBottom: 2,
  },
  profilePhone: {
    fontSize: 14,
    marginBottom: 2,
  },
  profileMemberSince: {
    fontSize: 12,
    opacity: 0.8,
  },
  profileStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statItem: {
    alignItems: 'center',
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
  },
  settingsCard: {
    marginBottom: 8,
  },
  logoutCard: {
    marginBottom: 8,
  },
  versionContainer: {
    padding: 20,
    alignItems: 'center',
  },
  versionText: {
    fontSize: 12,
    textAlign: 'center',
    marginBottom: 4,
  },
});

export default SettingsScreen;
