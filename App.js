import React, { useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from './screens/HomeScreen';
import ItemListScreen from './screens/ItemListScreen';
import AddItemScreen from './screens/AddItemScreen';
import ItemDetailsScreen from './screens/ItemDetailsScreen';
import EditItemScreen from './screens/EditItemScreen';

const Stack = createNativeStackNavigator();
const STORAGE_KEY = 'homesync_items';

export default function App() {
  const [items, setItems] = useState([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load saved inventory when the app opens. T
  useEffect(() => {
    async function loadItems() {
      try {
        const savedItems = await AsyncStorage.getItem(STORAGE_KEY);

        if (savedItems !== null) {
          setItems(JSON.parse(savedItems));
        }
      } catch (error) {
        console.log('Could not load saved items:', error);
      } finally {
        setIsLoaded(true);
      }
    }

    loadItems();
  }, []);

  useEffect(() => {
    async function saveItems() {
      if (isLoaded) {
        try {
          await AsyncStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(items)
          );
        } catch (error) {
          console.log('Could not save items:', error);
        }
      }
    }

    saveItems();
  }, [items, isLoaded]);

  function addItem(newItem) {
    setItems((currentItems) => [
      ...currentItems,
      { ...newItem, id: Date.now().toString() },
    ]);
  }

  function updateItem(updatedItem) {
    setItems((currentItems) =>
      currentItems.map((item) =>
        item.id === updatedItem.id ? updatedItem : item
      )
    );
  }

  function deleteItem(itemId) {
    setItems((currentItems) =>
      currentItems.filter((item) => item.id !== itemId)
    );
  }

  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{
          headerStyle: { backgroundColor: '#F5F8F2' },
          headerTintColor: '#254D32',
          headerTitleStyle: { fontWeight: 'bold' },
          contentStyle: { backgroundColor: '#F5F8F2' },
        }}
      >
        <Stack.Screen name="Home" options={{ title: 'HomeSync' }}>
          {(props) => (
            <HomeScreen {...props} items={items} />
          )}
        </Stack.Screen>

        <Stack.Screen name="ItemList" options={{ title: 'Inventory' }}>
          {(props) => (
            <ItemListScreen {...props} items={items} />
          )}
        </Stack.Screen>

        <Stack.Screen name="AddItem" options={{ title: 'Add New Item' }}>
          {(props) => (
            <AddItemScreen {...props} addItem={addItem} />
          )}
        </Stack.Screen>

        <Stack.Screen name="ItemDetails" options={{ title: 'Item Details' }}>
          {(props) => (
            <ItemDetailsScreen
              {...props}
              deleteItem={deleteItem}
              items={items}
            />
          )}
        </Stack.Screen>

        <Stack.Screen name="EditItem" options={{ title: 'Edit Item' }}>
          {(props) => (
            <EditItemScreen
              {...props}
              updateItem={updateItem}
            />
          )}
        </Stack.Screen>
      </Stack.Navigator>
    </NavigationContainer>
  );
}