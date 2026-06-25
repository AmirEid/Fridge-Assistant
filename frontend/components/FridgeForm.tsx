import { useState, useRef } from 'react';
import { View, Text, ScrollView as ScrollViewType, Pressable, TextInput, ScrollView } from 'react-native';
import formStyle from '../styles/formStyle'; 
import Ingredient from '../types/ingredients';
import { units } from '../constants/units'

// Dynamic functional forms. Both utilize transient states (tempItems, tempMeals) to 
// isolate real-time data inputs from the global state, ensuring mutations are only committed 
// to memory when the user explicitly triggers a "Save" or "Submit" click event.

interface FridgeProps {
    savedItems: Ingredient[];
    setSavedItems: (items: Ingredient[]) => void;
    isOpen: boolean;
    closeFridge: () => void;
}

export default function FridgeForm({ savedItems, setSavedItems, isOpen, closeFridge }: FridgeProps) {
    
    const [tempItems, setTempItems] = useState<Ingredient[]>(savedItems);
    const scrollRef = useRef<ScrollViewType>(null);
    const updateRow = (index: any, field: any, value: any) => {
        const updated: any = [...tempItems];
        updated[index][field] = value;
        setTempItems(updated);
    }

    const addRow = () => {
    setTempItems([...tempItems, { index: tempItems.length, name: '', quantity: 0, unit: 'kg' }]);
    setTimeout(() => {
        scrollRef.current?.scrollToEnd({ animated: true });
    }, 100); // small delay to let the new row render first
    }; 
    
    const removeRow = (index: number) => {
        const filtered = tempItems
        .filter((_, i) => i !== index)
        .map((item, i) => ({ ...item, index: i }));
        setTempItems(filtered);
    };
    
    const saveItems = () => {
        setSavedItems(tempItems);
        closeFridge();
    };
    
    if (!isOpen) return null;
    return (
        <View style={formStyle.overlay}>
            <View style={formStyle.modalContainer}>
                <View style={formStyle.header}>
                    <Text style={formStyle.headerTitle}>Fridge Items</Text>
                    <Pressable onPress={closeFridge}>
                        <Text style={formStyle.closeText}>Close</Text>
                    </Pressable>
                </View>
                <ScrollView ref={scrollRef} style={formStyle.rowsScroll}>
                    {tempItems.map((row, index) => (
                        <View key={index} style={formStyle.rowContainer}>
                            <TextInput
                                style={[formStyle.input, { flex: 2 }]}
                                placeholder="Item Name"
                                placeholderTextColor="#999"
                                value={row.name}
                                onChangeText={(text) => updateRow(index, 'name', text)}
                            />
                            <View style={formStyle.unitContainer}>
                                {units.map((unit) => (
                                    <Pressable
                                        key={unit}
                                        style={[formStyle.unitButton, row.unit === unit && formStyle.unitButtonActive]}
                                        onPress={() => updateRow(index, 'unit', unit)}
                                    >
                                        <Text style={[formStyle.unitText, row.unit === unit && formStyle.unitTextActive]}>{unit}</Text>
                                    </Pressable>
                                ))}
                            </View>
                            <TextInput
                                style={[formStyle.input, { flex: 1 }]}
                                placeholder="Qty"
                                placeholderTextColor="#999"
                                keyboardType="numeric"
                                value={row.quantity === 0 ? '' : String(row.quantity)}
                                onChangeText={(text) => updateRow(index, 'quantity', parseFloat(text.replace(/[^0-9.]/g, '')) || 0)}
                            />

                            <Pressable
                                style={formStyle.deleteButton}
                                onPress={() => removeRow(index)}
                            >
                                <Text style={formStyle.deleteButtonText}>✕</Text>
                            </Pressable>
                        </View>
                    ))}
                </ScrollView>
                <View style={formStyle.bottomBar}>
                    <Pressable
                        style={[formStyle.btn, formStyle.btnAdd]}
                        onPress={addRow}
                    >
                        <Text style={formStyle.btnText}>+ Add Row</Text>
                    </Pressable>
                    <Pressable
                        style={[formStyle.btn, formStyle.btnSave]}
                        onPress={saveItems}
                    >
                        <Text style={formStyle.btnText}>+ Save Items</Text>
                    </Pressable>
                </View>
            </View>
        </View>
    );
}