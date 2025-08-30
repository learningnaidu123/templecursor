import React from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';
import { Text, Card, useTheme } from 'react-native-paper';

const FeedbackScreen = () => {
  const theme = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <ScrollView style={styles.content}>
        <Card style={styles.postCard}>
          <Card.Content>
            <Text style={[styles.title, { color: theme.colors.onSurface }]}>
              Feedback
            </Text>
            <Text style={[styles.description, { color: theme.colors.onSurfaceVariant }]}>
              Share your thoughts, suggestions, and feedback about the temple app.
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

export default FeedbackScreen;
