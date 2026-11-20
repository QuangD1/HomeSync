import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ScrollView } from 'react-native';
import QuantitySelector from '../components/QuantitySelector';
import { formatDateInput, isValidDate } from '../utils/date';

export default function EditItemScreen({ navigation, route, updateItem }) {
  const item = route.params.item;

  const quantityMatch = String(item.quantity || '')
    .trim()
    .match(/^(\d*\.?\d+)\s*(.*)$/);

  const [name, setName] = useState(item.name);
  const [category, setCategory] = useState(item.category);
  const [quantity, setQuantity] = useState(
    quantityMatch ? quantityMatch[1] : ''
  );
  const [unit, setUnit] = useState(
    quantityMatch && quantityMatch[2]
      ? quantityMatch[2]
      : 'pieces'
  );
  const [expiration, setExpiration] = useState(item.expiration || '');

  function saveChanges() {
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

    updateItem({
      ...item,
      name: name.trim(),
      category,
      quantity: `${quantity.trim()} ${unit}`,
      expiration: expiration.trim(),
    });

    navigation.goBack();
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.heading}>Update Food Item</Text>

      <Text style={styles.subtitle}>
        Make changes to your inventory below.
      </Text>

      <View style={styles.formCard}>
        <Text style={styles.label}>Food Name</Text>
        <TextInput
          style={styles.input}
          value={name}
          onChangeText={setName}
          placeholder="Enter food name"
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
          value={expiration}
          onChangeText={(value) => setExpiration(formatDateInput(value))}
          placeholder="MM-DD-YYYY"
          keyboardType="number-pad"
          maxLength={10}
        />

        <Text style={styles.dateHint}>Month - Day - Year</Text>
      </View>

      <TouchableOpacity
        style={styles.saveButton}
        onPress={saveChanges}
      >
        <Text style={styles.saveButtonText}>Save Changes</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.cancelButton}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.cancelButtonText}>Cancel</Text>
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
    fontSize: 25,
    fontWeight: 'bold',
    color: '#254D32',
  },
  subtitle: {
    fontSize: 14,
    color: '#777',
    marginTop: 6,
    marginBottom: 22,
  },
  formCard: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 15,
  },
  label: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
    marginTop: 12,
  },
  input: {
    backgroundColor: '#F5F8F2',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    padding: 14,
    fontSize: 16,
    color: '#333',
  },
  categories: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  categoryButton: {
    backgroundColor: '#E5E5E5',
    padding: 12,
    borderRadius: 10,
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
    marginTop: 6,
  },
  saveButton: {
    backgroundColor: '#39764A',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 22,
  },
  saveButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
  cancelButton: {
    backgroundColor: '#E5E5E5',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 12,
  },
  cancelButtonText: {
    color: '#333',
    fontWeight: 'bold',
    fontSize: 16,
  },
});