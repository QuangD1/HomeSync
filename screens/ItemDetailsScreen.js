import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert, Image } from 'react-native';

export default function ItemDetailsScreen({ navigation, route, deleteItem, items }) {
  const item =
    items.find((food) => food.id === route.params.item.id) ||
    route.params.item;

  function removeItem() {
    Alert.alert(
      'Delete Item',
      'Are you sure you want to delete this item?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            deleteItem(item.id);
            navigation.popToTop();
          },
        },
      ]
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.topSection}>
        {item.imageUrl ? (
          <Image
            source={{ uri: item.imageUrl }}
            style={styles.foodImage}
          />
        ) : (
          <View style={styles.iconCircle}>
            <Text style={styles.icon}>🥗</Text>
          </View>
        )}

        <Text style={styles.heading}>{item.name}</Text>
        <Text style={styles.subtitle}>Food Item Details</Text>
      </View>

      <View style={styles.detailsCard}>
        <View style={styles.detailRow}>
          <Text style={styles.label}>Storage Location</Text>
          <Text style={styles.value}>{item.category}</Text>
        </View>

        <View style={styles.divider} />

        <View style={styles.detailRow}>
          <Text style={styles.label}>Quantity</Text>
          <Text style={styles.value}>{item.quantity}</Text>
        </View>

        <View style={styles.divider} />

        <View style={styles.detailRow}>
          <Text style={styles.label}>Expiration Date</Text>
          <Text style={styles.value}>{item.expiration}</Text>
        </View>
      </View>

      <TouchableOpacity
        style={styles.editButton}
        onPress={() =>
          navigation.navigate('EditItem', { item })
        }
      >
        <Text style={styles.editButtonText}>Edit Item</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.deleteButton}
        onPress={removeItem}
      >
        <Text style={styles.deleteButtonText}>Delete Item</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  topSection: {
    alignItems: 'center',
    marginTop: 25,
    marginBottom: 30,
  },
  foodImage: {
    width: 150,
    height: 150,
    borderRadius: 16,
    marginBottom: 15,
  },
  iconCircle: {
    width: 95,
    height: 95,
    borderRadius: 50,
    backgroundColor: '#DCEBDD',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
  },
  icon: {
    fontSize: 45,
  },
  heading: {
    fontSize: 27,
    fontWeight: 'bold',
    color: '#254D32',
  },
  subtitle: {
    fontSize: 14,
    color: '#777',
    marginTop: 5,
  },
  detailsCard: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 15,
  },
  detailRow: {
    paddingVertical: 12,
  },
  label: {
    fontSize: 14,
    color: '#777',
    marginBottom: 6,
  },
  value: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  divider: {
    height: 1,
    backgroundColor: '#eee',
  },
  editButton: {
    backgroundColor: '#39764A',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 25,
  },
  editButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
  deleteButton: {
    backgroundColor: '#FCE8E8',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 12,
  },
  deleteButtonText: {
    color: '#C94C4C',
    fontWeight: 'bold',
    fontSize: 16,
  },
});