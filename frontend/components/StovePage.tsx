import { View, Image, ImageBackground, Pressable, Text} from 'react-native';
import style from '../styles/kitchenStyle';
import { useState } from 'react';
import { PageProps } from '../types/pageProps';
import StoveForm from './StoveForm';
import MealPrep from "../types/mealPrep"

// Contextual image-background layouts mapping physical, friendly touch-targets 
// (e.g., an interactive illustration of a fridge or a kitchen stove) to open their 
// respective input modals.

export default function StovePage({savedMeals, setSavedMeals, onSubmit}: PageProps) {
    const [isStoveOpen, setIsStoveOpen] = useState(false);
    const [formKey, setFormKey] = useState(0);
    const onPressHandler = () => {
            setIsStoveOpen(!isStoveOpen);
            if (isStoveOpen) {
                setFormKey(prev => prev + 1); // ← increment key on close
            }
        };

    return (
        <ImageBackground
            source={require('../assets/images/background.png')}
            style={style.background}
        >
            <Text style={style.pageTitle}>Cooking Something?</Text>
            <View style={style.container}>
                <View style={style.shadowWrapper}>
                    <Pressable onPress={onPressHandler}>
                        <Image
                            source={require('../assets/images/stove.png')}
                            style={style.stove}
                        />
                    </Pressable>
                </View>
            </View>
                {
                    isStoveOpen && (
                        <StoveForm
                        key={formKey}
                        savedMeals={savedMeals ?? { mealType: "Breakfast", prepTime: 0, servings: 0}}
                        setSavedMeals={setSavedMeals ?? (() => {})}
                        isOpen={isStoveOpen}
                        closeStove={onPressHandler}
                        onSubmit={onSubmit ?? ((_meals: MealPrep) => {})}
                        />
                    )
                }
        </ImageBackground>
    );
}