import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet, Image } from 'react-native';
import { getExpirationDate, isExpired } from '../utils/date';
import { Ionicons } from '@expo/vector-icons';

export default function ItemListScreen({ navigation, route, items}) {
  const category = route.params?.category || 'Fridge';

  const filteredItems = items
    .filter((item) => item.category === category)
    .sort((a, b) => getExpirationDate(a.expiration) - getExpirationDate(b.expiration));

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>{category} Inventory</Text>

      <ScrollView>
        {filteredItems.map((item) => (
          <TouchableOpacity
            key={item.id}
            style={styles.itemCard}
            onPress={() =>
              navigation.navigate('ItemDetails', { item })
            }
          >
            <View style={styles.itemRow}>
              {item.imageUrl ? (
                <Image
                  source={{ uri: item.imageUrl }}
                  style={styles.foodImage}
                />
              ) : (
                <View
                  style={[
                    styles.imagePlaceholder,
                    isExpired(item.expiration) && {
                      backgroundColor: '#FCE8E8',
                    },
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
                  Quantity: {item.quantity}
                </Text>

                <Text
                  style={[
                    styles.expiration,
                    isExpired(item.expiration) && {
                      color: '#D93030',
                      fontWeight: 'bold',
                    },
                  ]}
                >
                  {isExpired(item.expiration)
                    ? `EXPIRED - ${item.expiration}`
                    : `Expires: ${item.expiration}`}
                </Text>
              </View>
            </View>
          </TouchableOpacity>
        ))}

        {filteredItems.length === 0 && (
          <Text style={styles.emptyText}>
            No items in this storage area.
          </Text>
        )}
      </ScrollView>

      <TouchableOpacity
        style={styles.addButton}
        onPress={() => navigation.navigate('AddItem', { category })}
      >
        <Text style={styles.addButtonText}>+ Add Item</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  heading: {
    fontSize: 23,
    fontWeight: 'bold',
    color: '#254D32',
    marginBottom: 20,
  },
  itemCard: {
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 10,
    marginBottom: 12,
  },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  foodImage: {
    width: 62,
    height: 62,
    borderRadius: 9,
    marginRight: 12,
  },
  imagePlaceholder: {
    width: 62,
    height: 62,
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
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  itemInfo: {
    color: '#666',
    marginTop: 5,
  },
  expiration: {
    color: '#547B52',
    marginTop: 5,
  },
  emptyText: {
    color: '#777',
    textAlign: 'center',
    marginTop: 20,
  },
  addButton: {
    backgroundColor: '#39764A',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
  },
  addButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
});