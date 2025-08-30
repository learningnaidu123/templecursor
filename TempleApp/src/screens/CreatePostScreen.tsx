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
  IconButton,
  Divider,
} from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const CreatePostScreen = () => {
  const theme = useTheme();
  const navigation = useNavigation();
  const [postContent, setPostContent] = useState('');
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [mediaType, setMediaType] = useState<'none' | 'image' | 'video'>('none');
  const [mediaUri, setMediaUri] = useState<string | null>(null);

  const availableTags = [
    'Sadhana', 'Meditation', 'Bhajan', 'Temple', 'Divine', 'Spiritual',
    'Yoga', 'BhagavadGita', 'Wisdom', 'Peace', 'Community', 'Festival',
    'Seva', 'Prayer', 'Mantra', 'Aarti', 'Prasad', 'Blessings'
  ];

  const handleTagToggle = (tag: string) => {
    if (selectedTags.includes(tag)) {
      setSelectedTags(selectedTags.filter(t => t !== tag));
    } else {
      if (selectedTags.length < 5) {
        setSelectedTags([...selectedTags, tag]);
      } else {
        Alert.alert('Maximum Tags', 'You can only select up to 5 tags');
      }
    }
  };

  const handleAddImage = () => {
    // This would typically open image picker
    Alert.alert('Add Image', 'Image picker would open here');
    setMediaType('image');
    setMediaUri('https://via.placeholder.com/300x200');
  };

  const handleAddVideo = () => {
    // This would typically open video picker
    Alert.alert('Add Video', 'Video picker would open here');
    setMediaType('video');
    setMediaUri('https://via.placeholder.com/300x200');
  };

  const handleRemoveMedia = () => {
    setMediaType('none');
    setMediaUri(null);
  };

  const handlePost = () => {
    if (!postContent.trim()) {
      Alert.alert('Error', 'Please enter some content for your post');
      return;
    }

    // This would typically send the post to the backend
    Alert.alert('Success', 'Post created successfully!', [
      { text: 'OK', onPress: () => navigation.goBack() }
    ]);
  };

  const renderMediaPreview = () => {
    if (mediaType === 'none' || !mediaUri) return null;

    return (
      <View style={styles.mediaPreview}>
        <Image
          source={{ uri: mediaUri }}
          style={styles.mediaImage}
          resizeMode="cover"
        />
        <View style={styles.mediaOverlay}>
          <IconButton
            icon="close"
            size={24}
            onPress={handleRemoveMedia}
            iconColor="white"
            style={styles.removeMediaButton}
          />
          {mediaType === 'video' && (
            <Icon name="play-circle" size={50} color="white" />
          )}
        </View>
      </View>
    );
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      {/* Header */}
      <View style={[styles.header, { backgroundColor: theme.colors.primary }]}>
        <View style={styles.headerContent}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Icon name="arrow-left" size={24} color={theme.colors.onPrimary} />
          </TouchableOpacity>
          <Text style={[styles.headerTitle, { color: theme.colors.onPrimary }]}>
            Create Post
          </Text>
          <TouchableOpacity onPress={handlePost}>
            <Text style={[styles.postButton, { color: theme.colors.onPrimary }]}>
              Post
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView style={styles.content}>
        {/* Post Content */}
        <View style={styles.section}>
          <Card style={styles.contentCard}>
            <Card.Content>
              <View style={styles.authorInfo}>
                <Icon name="account-circle" size={40} color={theme.colors.primary} />
                <View style={styles.authorDetails}>
                  <Text style={[styles.authorName, { color: theme.colors.onSurface }]}>
                    Priya Sharma
                  </Text>
                  <Text style={[styles.postTime, { color: theme.colors.onSurfaceVariant }]}>
                    Now
                  </Text>
                </View>
              </View>

              <Divider style={{ marginVertical: 16 }} />

              <TextInput
                mode="outlined"
                placeholder="What's on your mind? Share your spiritual journey, experiences, or thoughts..."
                value={postContent}
                onChangeText={setPostContent}
                multiline
                numberOfLines={6}
                style={styles.contentInput}
                outlineColor={theme.colors.outline}
                activeOutlineColor={theme.colors.primary}
              />

              {renderMediaPreview()}
            </Card.Content>
          </Card>
        </View>

        {/* Media Options */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.colors.onBackground }]}>
            Add Media
          </Text>
          <Card style={styles.mediaCard}>
            <Card.Content>
              <View style={styles.mediaOptions}>
                <TouchableOpacity
                  style={[styles.mediaOption, { borderColor: theme.colors.outline }]}
                  onPress={handleAddImage}
                >
                  <Icon name="image" size={24} color={theme.colors.primary} />
                  <Text style={[styles.mediaOptionText, { color: theme.colors.primary }]}>
                    Photo
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[styles.mediaOption, { borderColor: theme.colors.outline }]}
                  onPress={handleAddVideo}
                >
                  <Icon name="video" size={24} color={theme.colors.secondary} />
                  <Text style={[styles.mediaOptionText, { color: theme.colors.secondary }]}>
                    Video
                  </Text>
                </TouchableOpacity>
              </View>
            </Card.Content>
          </Card>
        </View>

        {/* Tags */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.colors.onBackground }]}>
            Add Tags (Optional)
          </Text>
          <Text style={[styles.sectionSubtitle, { color: theme.colors.onSurfaceVariant }]}>
            Select up to 5 tags to help others discover your post
          </Text>
          <Card style={styles.tagsCard}>
            <Card.Content>
              <View style={styles.tagsContainer}>
                {availableTags.map((tag) => (
                  <TouchableOpacity
                    key={tag}
                    onPress={() => handleTagToggle(tag)}
                  >
                    <Chip
                      mode={selectedTags.includes(tag) ? 'contained' : 'outlined'}
                      textStyle={{
                        color: selectedTags.includes(tag)
                          ? theme.colors.onPrimary
                          : theme.colors.primary
                      }}
                      style={{
                        marginRight: 8,
                        marginBottom: 8,
                        backgroundColor: selectedTags.includes(tag)
                          ? theme.colors.primary
                          : 'transparent',
                      }}
                    >
                      #{tag}
                    </Chip>
                  </TouchableOpacity>
                ))}
              </View>
            </Card.Content>
          </Card>
        </View>

        {/* Post Settings */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.colors.onBackground }]}>
            Post Settings
          </Text>
          <Card style={styles.settingsCard}>
            <Card.Content>
              <View style={styles.settingItem}>
                <Icon name="earth" size={20} color={theme.colors.onSurfaceVariant} />
                <View style={styles.settingInfo}>
                  <Text style={[styles.settingTitle, { color: theme.colors.onSurface }]}>
                    Public Post
                  </Text>
                  <Text style={[styles.settingDescription, { color: theme.colors.onSurfaceVariant }]}>
                    Anyone in the temple community can see this post
                  </Text>
                </View>
                <Icon name="chevron-right" size={20} color={theme.colors.onSurfaceVariant} />
              </View>

              <Divider style={{ marginVertical: 12 }} />

              <View style={styles.settingItem}>
                <Icon name="comment" size={20} color={theme.colors.onSurfaceVariant} />
                <View style={styles.settingInfo}>
                  <Text style={[styles.settingTitle, { color: theme.colors.onSurface }]}>
                    Allow Comments
                  </Text>
                  <Text style={[styles.settingDescription, { color: theme.colors.onSurfaceVariant }]}>
                    Community members can comment on your post
                  </Text>
                </View>
                <Icon name="chevron-right" size={20} color={theme.colors.onSurfaceVariant} />
              </View>
            </Card.Content>
          </Card>
        </View>

        {/* Post Button */}
        <View style={styles.section}>
          <Button
            mode="contained"
            onPress={handlePost}
            buttonColor={theme.colors.primary}
            disabled={!postContent.trim()}
            style={styles.postButtonLarge}
            contentStyle={styles.postButtonContent}
          >
            <Icon name="send" size={20} color={theme.colors.onPrimary} />
            <Text style={[styles.postButtonText, { color: theme.colors.onPrimary }]}>
              Share Post
            </Text>
          </Button>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    padding: 16,
    paddingTop: 20,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  postButton: {
    fontSize: 16,
    fontWeight: '600',
  },
  content: {
    flex: 1,
  },
  section: {
    padding: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 8,
  },
  sectionSubtitle: {
    fontSize: 14,
    marginBottom: 12,
  },
  contentCard: {
    marginBottom: 8,
  },
  authorInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  authorDetails: {
    marginLeft: 12,
    flex: 1,
  },
  authorName: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 2,
  },
  postTime: {
    fontSize: 12,
  },
  contentInput: {
    marginBottom: 16,
  },
  mediaPreview: {
    position: 'relative',
    marginTop: 16,
  },
  mediaImage: {
    width: '100%',
    height: 200,
    borderRadius: 8,
  },
  mediaOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  removeMediaButton: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  mediaCard: {
    marginBottom: 8,
  },
  mediaOptions: {
    flexDirection: 'row',
    gap: 16,
  },
  mediaOption: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 8,
    padding: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  mediaOptionText: {
    fontSize: 14,
    fontWeight: '600',
    marginTop: 8,
  },
  tagsCard: {
    marginBottom: 8,
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  settingsCard: {
    marginBottom: 8,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
  },
  settingInfo: {
    flex: 1,
    marginLeft: 12,
  },
  settingTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 2,
  },
  settingDescription: {
    fontSize: 14,
  },
  postButtonLarge: {
    marginTop: 16,
  },
  postButtonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  postButtonText: {
    fontSize: 16,
    fontWeight: '600',
  },
});

export default CreatePostScreen;
