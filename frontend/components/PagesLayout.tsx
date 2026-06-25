import { useRef } from 'react';
import { View } from 'react-native';
import PagerView from 'react-native-pager-view';
import { pageLoop } from '../constants/pages';
import { width } from '../constants/dimensions';
import ingredients from '../types/ingredients';
import MealPrep from '../types/mealPrep';

// Maps over the static pageLoop array to provision uniform full-width 
// containers wrapped in a swipable PagerView, cascading shared state hooks down 
// into individual screen steps.

interface pagesLayoutProps {
    pagerRef: React.RefObject<PagerView | null>;
    onPageSelected: (e: { nativeEvent: { position: number } }) => void;
    savedItems: ingredients[];
    setSavedItems: (items: ingredients[]) => void;
    savedMeals: MealPrep;
    setSavedMeals: (meals: MealPrep) => void;
    handleSubmit: (currentMeals: MealPrep) => void;
}

export default function PagesLayout(
    {pagerRef, onPageSelected, savedItems, setSavedItems, savedMeals, setSavedMeals, handleSubmit}: pagesLayoutProps) {

    return (
        <PagerView
        ref={pagerRef}
        style={{ flex: 1, width }}
        initialPage={1}
        onPageSelected={onPageSelected}
        >
            {pageLoop.map((page, index) => {
            const PageComponent = page.component;
            return (
                <View 
                key={`${page.id}-${index}`} 
                style={{ width: width, flex: 1 }}
                >
                    <PageComponent 
                        savedItems={savedItems}
                        setSavedItems={setSavedItems}
                        savedMeals={savedMeals}
                        setSavedMeals={setSavedMeals}
                        onSubmit={handleSubmit}
                    />
                </View>
            );
            })}
        </PagerView>
    );
}