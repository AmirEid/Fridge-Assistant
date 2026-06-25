import { View, Image, ImageBackground, Pressable, Text} from 'react-native';
import style from '../styles/kitchenStyle';
import React, { useState } from 'react';
import FridgeForm from './FridgeForm';
import { PageProps } from '../types/pageProps';

// Contextual image-background layouts mapping physical, friendly touch-targets
// (e.g., an interactive illustration of a fridge or a kitchen stove) to open their
// respective input modals.

export default function FridgePage({ savedItems, setSavedItems }: PageProps) {
    const [isFridgeOpen, setIsFridgeOpen] = useState(false);
    const onPressHandler = () => {
        setIsFridgeOpen(!isFridgeOpen);
    };

    return (
        <ImageBackground
            source={require('../assets/images/background.png')}
            style={style.background}
        >
            <Text style={style.pageTitle}>Stuff The Fridge</Text>
            <View style={style.container}>
                <View style={style.shadowWrapper}>
                    <Pressable onPress={onPressHandler}>
                        <Image
                            source={require('../assets/images/fridge.png')}
                            style={style.fridge}
                        />
                    </Pressable>
                </View>
            </View>
            {isFridgeOpen && (
                <FridgeForm 
                    savedItems={savedItems ?? []}
                    setSavedItems={setSavedItems ?? (() => {})}
                    isOpen={isFridgeOpen}
                    closeFridge={onPressHandler}
                />
            )}
        </ImageBackground>
    );
}