import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, Modal } from 'react-native';

const measurements = [
  'pieces','count','dozen','bottle','cups','tablespoon','teaspoon','fl oz','oz','lbs','grams','kg','mg','ml','L','pint','quart','gallon','servings'];

export default function QuantitySelector({ quantity, setQuantity, unit, setUnit }) {
  const [showMeasurements, setShowMeasurements] = useState(false);

  return (
    <>
      <View style={styles.quantityRow}>
        <TextInput
          style={styles.quantityInput}
          placeholder="Example: 1"
          value={quantity}
          onChangeText={setQuantity}
          keyboardType="decimal-pad"
        />

        <TouchableOpacity
          style={styles.unitButton}
          onPress={() => setShowMeasurements(true)}
        >
          <Text style={styles.unitText}>{unit}</Text>
          <Text style={styles.dropdownArrow}>▼</Text>
        </TouchableOpacity>
      </View>

      <Modal
        visible={showMeasurements}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setShowMeasurements(false)}
      >
        <View style={styles.modalBackground}>
          <View style={styles.modalContent}>
            <Text style={styles.modalHeading}>
              Choose Measurement
            </Text>

            <ScrollView>
              {measurements.map((measurement) => (
                <TouchableOpacity
                  key={measurement}
                  style={styles.measurementOption}
                  onPress={() => {
                    setUnit(measurement);
                    setShowMeasurements(false);
                  }}
                >
                  <Text style={styles.measurementText}>
                    {measurement}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>

            <TouchableOpacity
              style={styles.closeButton}
              onPress={() => setShowMeasurements(false)}
            >
              <Text style={styles.closeButtonText}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  quantityRow: {
    flexDirection: 'row',
    marginBottom: 18,
    gap: 10,
  },
  quantityInput: {
    flex: 1,
    backgroundColor: 'white',
    padding: 14,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#ddd',
    fontSize: 16,
  },
  unitButton: {
    width: 125,
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    padding: 14,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  unitText: {
    color: '#333',
    fontSize: 15,
  },
  dropdownArrow: {
    color: '#39764A',
    fontSize: 12,
  },
  modalBackground: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    padding: 25,
  },
  modalContent: {
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 20,
    maxHeight: '75%',
  },
  modalHeading: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#254D32',
    marginBottom: 15,
  },
  measurementOption: {
    paddingVertical: 13,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  measurementText: {
    fontSize: 16,
    color: '#333',
  },
  closeButton: {
    backgroundColor: '#E5E5E5',
    padding: 13,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 15,
  },
  closeButtonText: {
    color: '#333',
    fontWeight: 'bold',
  },
});