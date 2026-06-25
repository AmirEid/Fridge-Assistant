import recipe from '../types/recipe';
import { View, Text, ScrollView} from 'react-native';
import usePager from '../hooks/usePager';
import PagerView from 'react-native-pager-view';
import { width } from '../constants/dimensions';
import styles from '../styles/recipeCardStyle'

// Receives an array of finalized recipes, distributing them into individual 
// full-screen cards inside a nested vertical ScrollView for seamless step reading.


export default function RecipeCards({ recipes }: { recipes: recipe[] }) {
    const { pagerRef, onPageSelected } = usePager(recipes.length, false);

    return (
        <PagerView
            ref={pagerRef}
            style={{ flex: 1, width }}
            initialPage={0}
            onPageSelected={onPageSelected}
        >
            {recipes.map((recipe) => (
                <View key={recipe.recipeId} style={styles.card}>
                    <ScrollView contentContainerStyle={styles.scroll}>

                        {/* Title */}
                        <Text style={styles.title}>{recipe.title}</Text>

                        {/* Subtitle — desc + time */}
                        <Text style={styles.desc}>{recipe.desc}</Text>
                        <Text style={styles.time}>⏱ {recipe.prepTimeMin} minutes</Text>

                        <View style={styles.divider} />

                        {/* Ingredients */}
                        <Text style={styles.sectionTitle}>Ingredients</Text>
                        <Text style={styles.body}>{recipe.ingredientsUsed}</Text>

                        <View style={styles.divider} />

                        {/* Instructions */}
                        <Text style={styles.sectionTitle}>Instructions</Text>
                        <Text style={styles.body}>{recipe.instructions}</Text>
                        <View style={styles.divider} />

                    </ScrollView>
                </View>
            ))}
        </PagerView>
    );
}
