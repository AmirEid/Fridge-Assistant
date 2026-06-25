import MealPrep from "../types/mealPrep"
import { useState } from 'react';
import formStyle from '../styles/formStyle'; 
import { View, Text, ScrollView, Pressable, TextInput } from 'react-native';
import { meals } from '../constants/mealTypes'

// Dynamic functional forms. Both utilize transient states (tempItems, tempMeals) to 
// isolate real-time data inputs from the global state, ensuring mutations are only committed 
// to memory when the user explicitly triggers a "Save" or "Submit" click event.

interface StoveProps {
    savedMeals: MealPrep;
    setSavedMeals: (items: MealPrep) => void;
    isOpen: boolean;
    closeStove: () => void;
    onSubmit: (meals: MealPrep) => void;
}

export default function StoveForm({savedMeals, setSavedMeals, isOpen, closeStove, onSubmit}: StoveProps){
    
    const [tempMeals, setTempMeals] = useState<MealPrep>(savedMeals);

    const updateRow = (field: keyof MealPrep, value: any) => {
        setTempMeals({...tempMeals,[field]: value});
    }

    const sumbitForm = () => {
        setSavedMeals(tempMeals);
        closeStove();
        onSubmit(tempMeals);
    }

    if (!isOpen) return null;

    return (
        <View style={formStyle.overlay}>
            <View style={formStyle.modalContainer}>
                <View style={formStyle.header}>
                    <Text style={formStyle.headerTitle}>Cooking something?</Text>
                    <Pressable onPress={closeStove}>
                        <Text style={formStyle.closeText}>Close</Text>
                    </Pressable>
                </View>
                <ScrollView style={formStyle.rowsScroll}>
                    <View style={formStyle.rowContainer}>
                        <View style={formStyle.unitContainer}>
                            {meals.map((meal) => (
                                <Pressable
                                    key={meal}
                                    style={[formStyle.unitButton, tempMeals.mealType === meal && formStyle.unitButtonActive]}
                                    onPress={() => updateRow('mealType', meal)}
                                >
                                    <Text style={[formStyle.unitText, tempMeals.mealType === meal && formStyle.unitTextActive]}>{meal}</Text>
                                </Pressable>
                            ))}
                        </View>
                    </View>
                    <View style={formStyle.rowContainer}>
                        <TextInput
                            style={[formStyle.input, { flex: 1 }]}
                            placeholder="PrepTime in mins"
                            placeholderTextColor="#999"
                            keyboardType="numeric"
                            value={tempMeals.prepTime === 0 ? '' : String(tempMeals.prepTime)}
                            onChangeText={(text) => updateRow('prepTime', parseInt(text.replace(/[^0-9]/g, ''), 10) || 0)}
                        />
                    </View>
                    <View style={formStyle.rowContainer}>
                        <TextInput
                            style={[formStyle.input, { flex: 1 }]}
                            placeholder="Number of people"
                            placeholderTextColor="#999"
                            keyboardType="numeric"
                            value={tempMeals.servings === 0 ? '' : String(tempMeals.servings)}
                            onChangeText={(text) => updateRow('servings', parseInt(text.replace(/[^0-9]/g, ''), 10) || 0)}
                        />
                    </View>
                </ScrollView>
                <View style={formStyle.bottomBar}>
                    <Pressable
                        style={[formStyle.btn, formStyle.btnAdd]}
                        onPress={sumbitForm}>
                            <Text style={formStyle.btnText}>+ Submit</Text>
                    </Pressable>
                </View>
            </View>
        </View>
    );
}