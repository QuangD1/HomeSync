import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ActivityIndicator, ScrollView } from 'react-native';
import { searchFoodPhoto } from '../unsplash';
import QuantitySelector from '../components/QuantitySelector';
import { formatDateInput, isValidDate } from '../utils/date';

export default function AddItemScreen({ navigation, route, addItem }) {
  const [name, setName] = useState('');
  const [category, setCategory] = useState(
    route?.params?.category || 'Fridge'
  );
  const [quantity, setQuantity] = useState('');
  const [unit, setUnit] = useState('pieces');
  const [expiration, setExpiration] = useState('');
  const [saving, setSaving] = useState(false);

  async function saveItem() {
    if (!name.trim() || !quantity.trim() || !expiration.trim()) {
      Alert.alert('Missing Information', 'Please fill in all fields.');
      return;
    }

    if (
      Number(quantity) <= 0 ||
      !Number.isFinite(Number(quantity))
    ) {
      Alert.alert(
        'Invalid Quantity',
        'Please enter a valid number greater than zero.'
      );
      return;
    }

    if (!isValidDate(expiration)) {
      Alert.alert(
        'Invalid Date',
        'Please enter a valid date in MM-DD-YYYY format.'
      );
      return;
    }

    setSaving(true);

    let photo = null;

    try {
      photo = await searchFoodPhoto(name.trim());
    } catch (error) {
      Alert.alert(
        'Photo Not Found',
        'The item will still be saved without a photo.'
      );
    }

    addItem({
      name: name.trim(),
      category,
      quantity: `${quantity.trim()} ${unit}`,
      expiration: expiration,
      ...(photo || {}),
    });

    setName('');
    setQuantity('');
    setUnit('pieces');
    setExpiration('');
    setSaving(false);

    const routeNames = navigation.getState?.()?.routeNames || [];
    if (routeNames.includes('Home') && typeof navigation.replace === 'function') {
      navigation.replace('Home');
    } else {
      navigation.navigate('Main', { screen: 'Home' });
    }
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.heading}>Add Food Item</Text>

      <Text style={styles.label}>Food Name</Text>
      <TextInput
        style={styles.input}
        placeholder="Example: Milk"
        value={name}
        onChangeText={setName}
      />

      <Text style={styles.label}>Storage Location</Text>

      <View style={styles.categories}>
        {['Fridge', 'Pantry', 'Freezer'].map((option) => (
          <TouchableOpacity
            key={option}
            style={[
              styles.categoryButton,
              category === option && styles.selectedCategory,
            ]}
            onPress={() => setCategory(option)}
          >
            <Text
              style={[
                styles.categoryText,
                category === option && styles.selectedText,
              ]}
            >
              {option}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.label}>Quantity</Text>

      <QuantitySelector
        quantity={quantity}
        setQuantity={setQuantity}
        unit={unit}
        setUnit={setUnit}
      />

      <Text style={styles.label}>Expiration Date</Text>
      <TextInput
        style={styles.input}
        placeholder="MM-DD-YYYY"
        value={expiration}
        onChangeText={(value) => setExpiration(formatDateInput(value))}
        keyboardType="number-pad"
        maxLength={10}
      />

      <Text style={styles.dateHint}>Month - Day - Year</Text>

      <TouchableOpacity
        style={styles.saveButton}
        onPress={saveItem}
        disabled={saving}
      >
        {saving ? (
          <View style={styles.loadingRow}>
            <ActivityIndicator color="white" />
            <Text style={styles.loadingText}>Finding photo...</Text>
          </View>
        ) : (
          <Text style={styles.saveButtonText}>Save Item</Text>
        )}
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
  },
  heading: {
    fontSize: 23,
    fontWeight: 'bold',
    color: '#254D32',
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#333',
  },
  input: {
    backgroundColor: 'white',
    padding: 14,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#ddd',
    marginBottom: 18,
    fontSize: 16,
  },
  categories: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  categoryButton: {
    padding: 12,
    borderRadius: 10,
    backgroundColor: '#E5E5E5',
  },
  selectedCategory: {
    backgroundColor: '#39764A',
  },
  categoryText: {
    color: '#333',
    fontWeight: 'bold',
  },
  selectedText: {
    color: 'white',
  },
  dateHint: {
    color: '#777',
    fontSize: 12,
    marginTop: -12,
    marginBottom: 18,
  },
  saveButton: {
    backgroundColor: '#39764A',
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 20,
  },
  saveButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
  loadingRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  loadingText: {
    color: 'white',
    marginLeft: 10,
    fontWeight: 'bold',
  },
});