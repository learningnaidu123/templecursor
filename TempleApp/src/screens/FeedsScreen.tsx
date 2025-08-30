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
  Avatar,
  Chip,
  useTheme,
  FAB,
  IconButton,
  Menu,
  Divider,
} from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import moment from 'moment';

const FeedsScreen = () => {
  const theme = useTheme();
  const navigation = useNavigation();
  const [menuVisible, setMenuVisible] = useState<string | null>(null);

  const samplePosts = [
    {
      id: 1,
      author: {
        id: 1,
        name: 'Priya Sharma',
        avatar: 'https://via.placeholder.com/50',
        isFollowing: true,
      },
      content: 'Just completed my morning meditation. The peace I feel is indescribable. 🙏✨ #Sadhana #Meditation #Peace',
      media: {
        type: 'image',
        url: 'https://via.placeholder.com/300x200',
      },
      likes: 24,
      comments: 8,
      shares: 3,
      saves: 5,
      isLiked: false,
      isSaved: false,
      timestamp: moment().subtract(2, 'hours'),
      tags: ['Sadhana', 'Meditation', 'Peace'],
    },
    {
      id: 2,
      author: {
        id: 2,
        name: 'Rajesh Kumar',
        avatar: 'https://via.placeholder.com/50',
        isFollowing: false,
      },
      content: 'Beautiful bhajan session at the temple today. The divine atmosphere was truly uplifting! 🎵🕉️ #Bhajan #Temple #Divine',
      media: {
        type: 'video',
        url: 'https://via.placeholder.com/300x200',
        thumbnail: 'https://via.placeholder.com/300x200',
        duration: '2:45',
      },
      likes: 18,
      comments: 12,
      shares: 7,
      saves: 3,
      isLiked: true,
      isSaved: false,
      timestamp: moment().subtract(4, 'hours'),
      tags: ['Bhajan', 'Temple', 'Divine'],
    },
    {
      id: 3,
      author: {
        id: 3,
        name: 'Anita Patel',
        avatar: 'https://via.placeholder.com/50',
        isFollowing: true,
      },
      content: 'Sharing a beautiful quote from the Bhagavad Gita that resonated with me today: "Yoga is the journey of the self, through the self, to the self." 📖✨ #BhagavadGita #Wisdom #Yoga',
      media: null,
      likes: 31,
      comments: 15,
      shares: 12,
      saves: 8,
      isLiked: false,
      isSaved: true,
      timestamp: moment().subtract(6, 'hours'),
      tags: ['BhagavadGita', 'Wisdom', 'Yoga'],
    },
  ];

  const handleLike = (postId: number) => {
    // Toggle like state
    Alert.alert('Success', 'Post liked!');
  };

  const handleComment = (postId: number) => {
    navigation.navigate('PostDetail' as never, { postId } as never);
  };

  const handleShare = (postId: number) => {
    Alert.alert('Share Options', 'Choose sharing method', [
      { text: 'WhatsApp', onPress: () => Alert.alert('Shared to WhatsApp') },
      { text: 'Copy Link', onPress: () => Alert.alert('Link copied!') },
      { text: 'More Options', onPress: () => Alert.alert('More sharing options') },
      { text: 'Cancel', style: 'cancel' },
    ]);
  };

  const handleSave = (postId: number) => {
    Alert.alert('Success', 'Post saved!');
  };

  const handleFollow = (authorId: number) => {
    Alert.alert('Success', 'User followed!');
  };

  const renderMedia = (media: any) => {
    if (!media) return null;

    if (media.type === 'image') {
      return (
        <Image
          source={{ uri: media.url }}
          style={styles.postMedia}
          resizeMode="cover"
        />
      );
    }

    if (media.type === 'video') {
      return (
        <View style={styles.videoContainer}>
          <Image
            source={{ uri: media.thumbnail }}
            style={styles.postMedia}
            resizeMode="cover"
          />
          <View style={styles.videoOverlay}>
            <Icon name="play-circle" size={50} color="white" />
            <Text style={styles.videoDuration}>{media.duration}</Text>
          </View>
        </View>
      );
    }

    return null;
  };

  const renderPost = (post: any) => (
    <Card key={post.id} style={styles.postCard}>
      <Card.Content>
        {/* Post Header */}
        <View style={styles.postHeader}>
          <View style={styles.authorInfo}>
            <Avatar.Image size={40} source={{ uri: post.author.avatar }} />
            <View style={styles.authorDetails}>
              <Text style={[styles.authorName, { color: theme.colors.onSurface }]}>
                {post.author.name}
              </Text>
              <Text style={[styles.postTime, { color: theme.colors.onSurfaceVariant }]}>
                {post.timestamp.fromNow()}
              </Text>
            </View>
          </View>
          <View style={styles.postActions}>
            <Menu
              visible={menuVisible === post.id.toString()}
              onDismiss={() => setMenuVisible(null)}
              anchor={
                <IconButton
                  icon="dots-vertical"
                  onPress={() => setMenuVisible(post.id.toString())}
                />
              }
            >
              <Menu.Item
                onPress={() => {
                  setMenuVisible(null);
                  Alert.alert('Report Post');
                }}
                title="Report"
                leadingIcon="flag"
              />
              <Menu.Item
                onPress={() => {
                  setMenuVisible(null);
                  Alert.alert('Copy Link');
                }}
                title="Copy Link"
                leadingIcon="link"
              />
            </Menu>
            {!post.author.isFollowing && (
              <Button
                mode="outlined"
                onPress={() => handleFollow(post.author.id)}
                style={{ marginRight: 8 }}
                textColor={theme.colors.primary}
              >
                Follow
              </Button>
            )}
          </View>
        </View>

        {/* Post Content */}
        <Text style={[styles.postContent, { color: theme.colors.onSurface }]}>
          {post.content}
        </Text>

        {/* Post Tags */}
        {post.tags.length > 0 && (
          <View style={styles.tagsContainer}>
            {post.tags.map((tag: string, index: number) => (
              <Chip
                key={index}
                mode="outlined"
                textStyle={{ fontSize: 12 }}
                style={{ marginRight: 8, marginBottom: 8 }}
              >
                #{tag}
              </Chip>
            ))}
          </View>
        )}

        {/* Post Media */}
        {renderMedia(post.media)}

        {/* Post Stats */}
        <View style={styles.postStats}>
          <Text style={[styles.postStatsText, { color: theme.colors.onSurfaceVariant }]}>
            {post.likes} likes • {post.comments} comments • {post.shares} shares
          </Text>
        </View>

        <Divider style={{ marginVertical: 12 }} />

        {/* Post Actions */}
        <View style={styles.postActions}>
          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => handleLike(post.id)}
          >
            <Icon
              name={post.isLiked ? 'heart' : 'heart-outline'}
              size={24}
              color={post.isLiked ? theme.colors.error : theme.colors.onSurfaceVariant}
            />
            <Text style={[styles.actionText, { color: theme.colors.onSurfaceVariant }]}>
              Like
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => handleComment(post.id)}
          >
            <Icon name="comment-outline" size={24} color={theme.colors.onSurfaceVariant} />
            <Text style={[styles.actionText, { color: theme.colors.onSurfaceVariant }]}>
              Comment
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => handleShare(post.id)}
          >
            <Icon name="share-outline" size={24} color={theme.colors.onSurfaceVariant} />
            <Text style={[styles.actionText, { color: theme.colors.onSurfaceVariant }]}>
              Share
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => handleSave(post.id)}
          >
            <Icon
              name={post.isSaved ? 'bookmark' : 'bookmark-outline'}
              size={24}
              color={post.isSaved ? theme.colors.primary : theme.colors.onSurfaceVariant}
            />
            <Text style={[styles.actionText, { color: theme.colors.onSurfaceVariant }]}>
              Save
            </Text>
          </TouchableOpacity>
        </View>
      </Card.Content>
    </Card>
  );

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      {/* Header */}
      <View style={[styles.header, { backgroundColor: theme.colors.primary }]}>
        <Text style={[styles.headerTitle, { color: theme.colors.onPrimary }]}>
          Community Feed
        </Text>
        <Text style={[styles.headerSubtitle, { color: theme.colors.onPrimary }]}>
          Connect with your temple family
        </Text>
      </View>

      {/* Feed Content */}
      <ScrollView style={styles.feedContainer}>
        {samplePosts.map(renderPost)}
      </ScrollView>

      {/* Floating Action Button */}
      <FAB
        icon="plus"
        style={[styles.fab, { backgroundColor: theme.colors.primary }]}
        onPress={() => navigation.navigate('CreatePost' as never)}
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
    marginBottom: 8,
  },
  headerSubtitle: {
    fontSize: 16,
    textAlign: 'center',
    opacity: 0.9,
  },
  feedContainer: {
    flex: 1,
    padding: 16,
  },
  postCard: {
    marginBottom: 16,
  },
  postHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  authorInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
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
  postActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  postContent: {
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 12,
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 12,
  },
  postMedia: {
    width: '100%',
    height: 200,
    borderRadius: 8,
    marginBottom: 12,
  },
  videoContainer: {
    position: 'relative',
    marginBottom: 12,
  },
  videoOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  videoDuration: {
    color: 'white',
    fontSize: 12,
    marginTop: 8,
  },
  postStats: {
    marginBottom: 8,
  },
  postStatsText: {
    fontSize: 14,
  },
  actionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
    gap: 4,
  },
  actionText: {
    fontSize: 14,
  },
  fab: {
    position: 'absolute',
    margin: 16,
    right: 0,
    bottom: 0,
  },
});

export default FeedsScreen;
