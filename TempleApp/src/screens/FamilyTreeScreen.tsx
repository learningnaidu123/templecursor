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
  FAB,
  IconButton,
  Avatar,
  Divider,
} from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const FamilyTreeScreen = () => {
  const theme = useTheme();
  const [currentStep, setCurrentStep] = useState(0);
  const [familyData, setFamilyData] = useState({
    familyName: '',
    parents: {
      father: { name: '', isAlive: true, phone: '', email: '' },
      mother: { name: '', isAlive: true, phone: '', email: '' },
    },
    hasChildren: false,
    children: [],
    siblings: [],
    viewMode: 'form', // 'form' or 'tree'
  });

  const onboardingSteps = [
    {
      id: 0,
      title: 'Welcome to Family Tree',
      description: 'Create and manage your family connections within the temple community',
      image: 'https://via.placeholder.com/300x200',
      benefits: [
        'Connect with extended family members',
        'Share family traditions and values',
        'Organize family events and celebrations',
        'Preserve family history and lineage',
      ],
    },
    {
      id: 1,
      title: 'Enter Family Name',
      description: 'Start by entering your family name',
      type: 'familyName',
    },
    {
      id: 2,
      title: 'Add Parents',
      description: 'Enter your parents\' information',
      type: 'parents',
    },
    {
      id: 3,
      title: 'Do you have children?',
      description: 'Let us know if you have children to add',
      type: 'hasChildren',
    },
    {
      id: 4,
      title: 'Add Children',
      description: 'Enter your children\'s names',
      type: 'children',
      show: familyData.hasChildren,
    },
    {
      id: 5,
      title: 'Add Siblings',
      description: 'Enter your siblings\' names',
      type: 'siblings',
    },
  ];

  const handleNext = () => {
    if (currentStep < onboardingSteps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleFamilyNameSubmit = () => {
    if (familyData.familyName.trim()) {
      handleNext();
    } else {
      Alert.alert('Error', 'Please enter your family name');
    }
  };

  const handleParentsSubmit = () => {
    if (familyData.parents.father.name.trim() && familyData.parents.mother.name.trim()) {
      handleNext();
    } else {
      Alert.alert('Error', 'Please enter both parents\' names');
    }
  };

  const handleChildrenSubmit = () => {
    if (familyData.children.length > 0) {
      handleNext();
    } else {
      Alert.alert('Error', 'Please add at least one child');
    }
  };

  const handleSiblingsSubmit = () => {
    // Complete the family tree setup
    Alert.alert('Success', 'Your family tree has been created successfully!');
    setCurrentStep(0);
  };

  const addChild = () => {
    if (familyData.children.length < 10) {
      setFamilyData(prev => ({
        ...prev,
        children: [...prev.children, { name: '', age: '', gender: '' }],
      }));
    }
  };

  const removeChild = (index: number) => {
    setFamilyData(prev => ({
      ...prev,
      children: prev.children.filter((_, i) => i !== index),
    }));
  };

  const updateChild = (index: number, field: string, value: string) => {
    setFamilyData(prev => ({
      ...prev,
      children: prev.children.map((child, i) =>
        i === index ? { ...child, [field]: value } : child
      ),
    }));
  };

  const addSibling = () => {
    if (familyData.siblings.length < 10) {
      setFamilyData(prev => ({
        ...prev,
        siblings: [...prev.siblings, { name: '', age: '', gender: '' }],
      }));
    }
  };

  const removeSibling = (index: number) => {
    setFamilyData(prev => ({
      ...prev,
      siblings: prev.siblings.filter((_, i) => i !== index),
    }));
  };

  const updateSibling = (index: number, field: string, value: string) => {
    setFamilyData(prev => ({
      ...prev,
      siblings: prev.siblings.map((sibling, i) =>
        i === index ? { ...sibling, [field]: value } : sibling
      ),
    }));
  };

  const renderOnboardingStep = () => {
    const step = onboardingSteps[currentStep];

    if (step.type === 'familyName') {
      return (
        <Card style={styles.stepCard}>
          <Card.Content>
            <Text style={[styles.stepTitle, { color: theme.colors.onSurface }]}>
              {step.title}
            </Text>
            <Text style={[styles.stepDescription, { color: theme.colors.onSurfaceVariant }]}>
              {step.description}
            </Text>
            <TextInput
              mode="outlined"
              label="Family Name"
              value={familyData.familyName}
              onChangeText={(text) => setFamilyData(prev => ({ ...prev, familyName: text }))}
              style={{ marginTop: 20, marginBottom: 20 }}
              outlineColor={theme.colors.outline}
              activeOutlineColor={theme.colors.primary}
            />
            <Button
              mode="contained"
              onPress={handleFamilyNameSubmit}
              buttonColor={theme.colors.primary}
              disabled={!familyData.familyName.trim()}
            >
              Continue
            </Button>
          </Card.Content>
        </Card>
      );
    }

    if (step.type === 'parents') {
      return (
        <Card style={styles.stepCard}>
          <Card.Content>
            <Text style={[styles.stepTitle, { color: theme.colors.onSurface }]}>
              {step.title}
            </Text>
            <Text style={[styles.stepDescription, { color: theme.colors.onSurfaceVariant }]}>
              {step.description}
            </Text>
            
            <View style={styles.parentSection}>
              <Text style={[styles.sectionLabel, { color: theme.colors.onSurface }]}>
                Father
              </Text>
              <TextInput
                mode="outlined"
                label="Father's Name"
                value={familyData.parents.father.name}
                onChangeText={(text) => setFamilyData(prev => ({
                  ...prev,
                  parents: { ...prev.parents, father: { ...prev.parents.father, name: text } }
                }))}
                style={{ marginBottom: 12 }}
                outlineColor={theme.colors.outline}
                activeOutlineColor={theme.colors.primary}
              />
              <TextInput
                mode="outlined"
                label="Phone Number (Optional)"
                value={familyData.parents.father.phone}
                onChangeText={(text) => setFamilyData(prev => ({
                  ...prev,
                  parents: { ...prev.parents, father: { ...prev.parents.father, phone: text } }
                }))}
                style={{ marginBottom: 12 }}
                keyboardType="phone-pad"
                outlineColor={theme.colors.outline}
                activeOutlineColor={theme.colors.primary}
              />
            </View>

            <View style={styles.parentSection}>
              <Text style={[styles.sectionLabel, { color: theme.colors.onSurface }]}>
                Mother
              </Text>
              <TextInput
                mode="outlined"
                label="Mother's Name"
                value={familyData.parents.mother.name}
                onChangeText={(text) => setFamilyData(prev => ({
                  ...prev,
                  parents: { ...prev.parents, mother: { ...prev.parents.mother, name: text } }
                }))}
                style={{ marginBottom: 12 }}
                outlineColor={theme.colors.outline}
                activeOutlineColor={theme.colors.primary}
              />
              <TextInput
                mode="outlined"
                label="Phone Number (Optional)"
                value={familyData.parents.mother.phone}
                onChangeText={(text) => setFamilyData(prev => ({
                  ...prev,
                  parents: { ...prev.parents, mother: { ...prev.parents.mother, phone: text } }
                }))}
                style={{ marginBottom: 12 }}
                keyboardType="phone-pad"
                outlineColor={theme.colors.outline}
                activeOutlineColor={theme.colors.primary}
              />
            </View>

            <Button
              mode="contained"
              onPress={handleParentsSubmit}
              buttonColor={theme.colors.primary}
              disabled={!familyData.parents.father.name.trim() || !familyData.parents.mother.name.trim()}
            >
              Continue
            </Button>
          </Card.Content>
        </Card>
      );
    }

    if (step.type === 'hasChildren') {
      return (
        <Card style={styles.stepCard}>
          <Card.Content>
            <Text style={[styles.stepTitle, { color: theme.colors.onSurface }]}>
              {step.title}
            </Text>
            <Text style={[styles.stepDescription, { color: theme.colors.onSurfaceVariant }]}>
              {step.description}
            </Text>
            
            <View style={styles.choiceButtons}>
              <Button
                mode={familyData.hasChildren ? 'contained' : 'outlined'}
                onPress={() => setFamilyData(prev => ({ ...prev, hasChildren: true }))}
                buttonColor={familyData.hasChildren ? theme.colors.primary : undefined}
                textColor={familyData.hasChildren ? theme.colors.onPrimary : theme.colors.primary}
                style={{ flex: 1, marginRight: 8 }}
              >
                Yes, I have children
              </Button>
              <Button
                mode={!familyData.hasChildren ? 'contained' : 'outlined'}
                onPress={() => setFamilyData(prev => ({ ...prev, hasChildren: false }))}
                buttonColor={!familyData.hasChildren ? theme.colors.primary : undefined}
                textColor={!familyData.hasChildren ? theme.colors.onPrimary : theme.colors.primary}
                style={{ flex: 1, marginLeft: 8 }}
              >
                No children
              </Button>
            </View>

            <Button
              mode="contained"
              onPress={handleNext}
              buttonColor={theme.colors.primary}
              style={{ marginTop: 20 }}
            >
              Continue
            </Button>
          </Card.Content>
        </Card>
      );
    }

    if (step.type === 'children' && familyData.hasChildren) {
      return (
        <Card style={styles.stepCard}>
          <Card.Content>
            <Text style={[styles.stepTitle, { color: theme.colors.onSurface }]}>
              {step.title}
            </Text>
            <Text style={[styles.stepDescription, { color: theme.colors.onSurfaceVariant }]}>
              {step.description}
            </Text>
            
            {familyData.children.map((child, index) => (
              <View key={index} style={styles.familyMemberInput}>
                <View style={styles.memberHeader}>
                  <Text style={[styles.memberLabel, { color: theme.colors.onSurface }]}>
                    Child {index + 1}
                  </Text>
                  <IconButton
                    icon="close"
                    size={20}
                    onPress={() => removeChild(index)}
                    iconColor={theme.colors.error}
                  />
                </View>
                <TextInput
                  mode="outlined"
                  label="Name"
                  value={child.name}
                  onChangeText={(text) => updateChild(index, 'name', text)}
                  style={{ marginBottom: 8 }}
                  outlineColor={theme.colors.outline}
                  activeOutlineColor={theme.colors.primary}
                />
                <View style={styles.rowInputs}>
                  <TextInput
                    mode="outlined"
                    label="Age"
                    value={child.age}
                    onChangeText={(text) => updateChild(index, 'age', text)}
                    style={{ flex: 1, marginRight: 8 }}
                    keyboardType="numeric"
                    outlineColor={theme.colors.outline}
                    activeOutlineColor={theme.colors.primary}
                  />
                  <TextInput
                    mode="outlined"
                    label="Gender"
                    value={child.gender}
                    onChangeText={(text) => updateChild(index, 'gender', text)}
                    style={{ flex: 1, marginLeft: 8 }}
                    outlineColor={theme.colors.outline}
                    activeOutlineColor={theme.colors.primary}
                  />
                </View>
              </View>
            ))}

            <Button
              mode="outlined"
              onPress={addChild}
              textColor={theme.colors.primary}
              style={{ marginBottom: 20 }}
              disabled={familyData.children.length >= 10}
            >
              Add Another Child
            </Button>

            <Button
              mode="contained"
              onPress={handleChildrenSubmit}
              buttonColor={theme.colors.primary}
              disabled={familyData.children.length === 0}
            >
              Continue
            </Button>
          </Card.Content>
        </Card>
      );
    }

    if (step.type === 'siblings') {
      return (
        <Card style={styles.stepCard}>
          <Card.Content>
            <Text style={[styles.stepTitle, { color: theme.colors.onSurface }]}>
              {step.title}
            </Text>
            <Text style={[styles.stepDescription, { color: theme.colors.onSurfaceVariant }]}>
              {step.description}
            </Text>
            
            {familyData.siblings.map((sibling, index) => (
              <View key={index} style={styles.familyMemberInput}>
                <View style={styles.memberHeader}>
                  <Text style={[styles.memberLabel, { color: theme.colors.onSurface }]}>
                    Sibling {index + 1}
                  </Text>
                  <IconButton
                    icon="close"
                    size={20}
                    onPress={() => removeSibling(index)}
                    iconColor={theme.colors.error}
                  />
                </View>
                <TextInput
                  mode="outlined"
                  label="Name"
                  value={sibling.name}
                  onChangeText={(text) => updateSibling(index, 'name', text)}
                  style={{ marginBottom: 8 }}
                  outlineColor={theme.colors.outline}
                  activeOutlineColor={theme.colors.primary}
                />
                <View style={styles.rowInputs}>
                  <TextInput
                    mode="outlined"
                    label="Age"
                    value={sibling.age}
                    onChangeText={(text) => updateSibling(index, 'age', text)}
                    style={{ flex: 1, marginRight: 8 }}
                    keyboardType="numeric"
                    outlineColor={theme.colors.outline}
                    activeOutlineColor={theme.colors.primary}
                  />
                  <TextInput
                    mode="outlined"
                    label="Gender"
                    value={sibling.gender}
                    onChangeText={(text) => updateSibling(index, 'gender', text)}
                    style={{ flex: 1, marginLeft: 8 }}
                    outlineColor={theme.colors.outline}
                    activeOutlineColor={theme.colors.primary}
                  />
                </View>
              </View>
            ))}

            <Button
              mode="outlined"
              onPress={addSibling}
              textColor={theme.colors.primary}
              style={{ marginBottom: 20 }}
              disabled={familyData.siblings.length >= 10}
            >
              Add Another Sibling
            </Button>

            <Button
              mode="contained"
              onPress={handleSiblingsSubmit}
              buttonColor={theme.colors.primary}
            >
              Complete Family Tree
            </Button>
          </Card.Content>
        </Card>
      );
    }

    // Default welcome step
    return (
      <Card style={styles.welcomeCard}>
        <Card.Content>
          <Image
            source={{ uri: step.image }}
            style={styles.welcomeImage}
            resizeMode="cover"
          />
          <Text style={[styles.welcomeTitle, { color: theme.colors.onSurface }]}>
            {step.title}
          </Text>
          <Text style={[styles.welcomeDescription, { color: theme.colors.onSurfaceVariant }]}>
            {step.description}
          </Text>
          
          <View style={styles.benefitsList}>
            {step.benefits?.map((benefit, index) => (
              <View key={index} style={styles.benefitItem}>
                <Icon name="check-circle" size={20} color={theme.colors.success} />
                <Text style={[styles.benefitText, { color: theme.colors.onSurface }]}>
                  {benefit}
                </Text>
              </View>
            ))}
          </View>

          <Button
            mode="contained"
            onPress={handleNext}
            buttonColor={theme.colors.primary}
            style={{ marginTop: 20 }}
          >
            Get Started
          </Button>
        </Card.Content>
      </Card>
    );
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      {/* Header */}
      <View style={[styles.header, { backgroundColor: theme.colors.primary }]}>
        <Icon name="account-tree" size={40} color={theme.colors.onPrimary} />
        <Text style={[styles.headerTitle, { color: theme.colors.onPrimary }]}>
          Family Tree
        </Text>
        <Text style={[styles.headerSubtitle, { color: theme.colors.onPrimary }]}>
          Connect with your family
        </Text>
      </View>

      {/* Progress Indicator */}
      <View style={styles.progressContainer}>
        <View style={styles.progressBar}>
          <View
            style={[
              styles.progressFill,
              {
                width: `${((currentStep + 1) / onboardingSteps.length) * 100}%`,
                backgroundColor: theme.colors.primary,
              },
            ]}
          />
        </View>
        <Text style={[styles.progressText, { color: theme.colors.onSurfaceVariant }]}>
          Step {currentStep + 1} of {onboardingSteps.length}
        </Text>
      </View>

      {/* Content */}
      <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer}>
        {renderOnboardingStep()}
      </ScrollView>

      {/* Navigation */}
      {currentStep > 0 && (
        <View style={styles.navigation}>
          <Button
            mode="outlined"
            onPress={handlePrevious}
            textColor={theme.colors.primary}
          >
            Previous
          </Button>
        </View>
      )}

      {/* View Mode Toggle */}
      {currentStep === 0 && (
        <View style={styles.viewToggle}>
          <Button
            mode={familyData.viewMode === 'form' ? 'contained' : 'outlined'}
            onPress={() => setFamilyData(prev => ({ ...prev, viewMode: 'form' }))}
            buttonColor={familyData.viewMode === 'form' ? theme.colors.primary : undefined}
            textColor={familyData.viewMode === 'form' ? theme.colors.onPrimary : theme.colors.primary}
            style={{ flex: 1, marginRight: 8 }}
          >
            Form View
          </Button>
          <Button
            mode={familyData.viewMode === 'tree' ? 'contained' : 'outlined'}
            onPress={() => setFamilyData(prev => ({ ...prev, viewMode: 'tree' }))}
            buttonColor={familyData.viewMode === 'tree' ? theme.colors.primary : undefined}
            textColor={familyData.viewMode === 'tree' ? theme.colors.onPrimary : theme.colors.primary}
            style={{ flex: 1, marginLeft: 8 }}
          >
            Tree View
          </Button>
        </View>
      )}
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
  progressContainer: {
    padding: 16,
    alignItems: 'center',
  },
  progressBar: {
    width: '100%',
    height: 8,
    backgroundColor: '#E0E0E0',
    borderRadius: 4,
    marginBottom: 8,
  },
  progressFill: {
    height: '100%',
    borderRadius: 4,
  },
  progressText: {
    fontSize: 14,
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    padding: 16,
    paddingBottom: 100,
  },
  welcomeCard: {
    marginBottom: 16,
  },
  welcomeImage: {
    width: '100%',
    height: 200,
    borderRadius: 8,
    marginBottom: 16,
  },
  welcomeTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 12,
  },
  welcomeDescription: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 20,
    lineHeight: 24,
  },
  benefitsList: {
    marginBottom: 20,
  },
  benefitItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  benefitText: {
    fontSize: 16,
    marginLeft: 12,
    flex: 1,
  },
  stepCard: {
    marginBottom: 16,
  },
  stepTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  stepDescription: {
    fontSize: 16,
    marginBottom: 20,
    lineHeight: 24,
  },
  parentSection: {
    marginBottom: 20,
  },
  sectionLabel: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 8,
  },
  choiceButtons: {
    flexDirection: 'row',
    marginTop: 20,
  },
  familyMemberInput: {
    marginBottom: 20,
    padding: 16,
    backgroundColor: '#F5F5F5',
    borderRadius: 8,
  },
  memberHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  memberLabel: {
    fontSize: 16,
    fontWeight: '600',
  },
  rowInputs: {
    flexDirection: 'row',
  },
  navigation: {
    padding: 16,
    alignItems: 'center',
  },
  viewToggle: {
    flexDirection: 'row',
    padding: 16,
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'white',
    borderTopWidth: 1,
    borderTopColor: '#E0E0E0',
  },
});

export default FamilyTreeScreen;
