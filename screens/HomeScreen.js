import React, { useState } from 'react';
import { View, Text, TextInput, ScrollView, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { getExpirationDate, isExpired } from '../utils/date';

export default function HomeScreen({ navigation, items }) {
  const [search, setSearch] = useState('');

  const sortedItems = [...items]
    .filter((item) =>
      item.name.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) => getExpirationDate(a.expiration) - getExpirationDate(b.expiration));

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Welcome to HomeSync!</Text>
      <Text style={styles.subtitle}>Keep track of your food at home.</Text>

      <TextInput
        style={styles.search}
        placeholder="Search food..."
        value={search}
        onChangeText={setSearch}
      />

      <Text style={styles.sectionTitle}>My Inventory</Text>

      <View style={styles.categories}>
        {['Fridge', 'Pantry', 'Freezer'].map((category) => (
          <TouchableOpacity
            key={category}
            style={styles.categoryButton}
            onPress={() =>
              navigation.navigate('ItemList', { category })
            }
          >
            <Text style={styles.categoryText}>{category}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.sectionTitle}>Food Items</Text>
      <Text style={styles.smallText}>
        Items are sorted by expiration date.
      </Text>

      <ScrollView>
        {sortedItems.map((item) => (
          <TouchableOpacity
            key={item.id}
            style={styles.itemCard}
            onPress={() =>
              navigation.navigate('ItemDetails', { item })
            }
          >
            {item.imageUrl ? (
              <Image
                source={{ uri: item.imageUrl }}
                style={styles.foodImage}
              />
            ) : (
              <View
                style={[
                    styles.imagePlaceholder,
                    isExpired(item.expiration) && styles.expiredImagePlaceholder,
                ]}
              >
                <Ionicons
                   name="alert-circle"
                   size={30}
                   color={isExpired(item.expiration) ? '#D93030' : '#39764A'}
                />
              </View>
            )}

            <View style={styles.itemText}>
              <Text style={styles.itemName}>{item.name}</Text>
              <Text style={styles.itemInfo}>
                {item.category} • {item.quantity}
              </Text>
            </View>

            <View style={styles.expirationContainer}>
              <Text style={styles.expiration}>
                {item.expiration}
              </Text>

              {isExpired(item.expiration) && (
                <Text style={styles.expiredText}>EXPIRED</Text>
              )}
            </View>
          </TouchableOpacity>
        ))}

        {sortedItems.length === 0 && (
          <Text style={styles.emptyText}>No food items found.</Text>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  heading: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#254D32',
  },
  subtitle: {
    fontSize: 14,
    color: '#666',
    marginTop: 5,
    marginBottom: 15,
  },
  search: {
    backgroundColor: 'white',
    padding: 14,
    borderRadius: 10,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  sectionTitle: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#254D32',
    marginBottom: 10,
  },
  categories: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  categoryButton: {
    backgroundColor: '#DCEBDD',
    padding: 12,
    borderRadius: 10,
    width: '31%',
    alignItems: 'center',
  },
  categoryText: {
    color: '#254D32',
    fontWeight: 'bold',
  },
  smallText: {
    color: '#777',
    marginBottom: 10,
  },
  itemCard: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  foodImage: {
    width: 58,
    height: 58,
    borderRadius: 9,
    marginRight: 12,
  },
  imagePlaceholder: {
    width: 58,
    height: 58,
    borderRadius: 9,
    marginRight: 12,
    backgroundColor: '#DCEBDD',
    alignItems: 'center',
    justifyContent: 'center',
  },
  placeholderText: {
    fontSize: 27,
  },
  itemText: {
    flex: 1,
  },
  itemName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  itemInfo: {
    color: '#777',
    marginTop: 4,
  },
  expiration: {
    color: '#547B52',
    fontSize: 12,
  },
  emptyText: {
    color: '#777',
    textAlign: 'center',
    marginTop: 20,
  },
  expiredImagePlaceholder: {
    backgroundColor: '#FCE8E8',
  },
  expirationContainer: {
    alignItems: 'flex-end',
  },
  expiredText: {
    color: '#D93030',
    fontWeight: 'bold',
    fontSize: 11,
    marginTop: 5,
  },
});