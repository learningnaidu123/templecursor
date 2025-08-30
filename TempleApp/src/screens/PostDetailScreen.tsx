import React from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';
import { Text, Card, useTheme } from 'react-native-paper';

const PostDetailScreen = () => {
  const theme = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <ScrollView style={styles.content}>
        <Card style={styles.postCard}>
          <Card.Content>
            <Text style={[styles.title, { color: theme.colors.onSurface }]}>
              Post Detail Screen
            </Text>
            <Text style={[styles.description, { color: theme.colors.onSurfaceVariant }]}>
              This screen will show detailed post information, comments, and interactions.
            </Text>
          </Card.Content>
        </Card>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    padding: 16,
  },
  postCard: {
    marginBottom: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
  },
});

export default PostDetailScreen;
