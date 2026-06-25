import { View, Text , Pressable} from 'react-native';
import usePager from '../hooks/usePager';
import style from '../styles/kitchenStyle';
import { width, height} from '../constants/dimensions';
import { pageLoop } from '../constants/pages';
import useShowWelcome from '../hooks/showWelcome';
import { useEffect, useState } from 'react';
import welcomeStyle from '../styles/overlayWelcome';
import closeBtn from '../styles/closeBtn';
import ingredients from '../types/ingredients';
import MealPrep from '../types/mealPrep';
import useSubmit from '../hooks/useSubmit'
import LoadingPage from '../components/loadingPage';
import RecipeCards from '../components/recipeCards';
import PagesLayout from '../components/PagesLayout';

//Serves as the central state hub. Houses the primary source of truth for items 
// (savedItems) and cooking configs (savedMeals). Coordinates global loading overlays,
//  error disclosures, welcome states, and final recipe presentation blocks.


export default function index() {
  const { showWelcome, hideWelcome } = useShowWelcome();
  const { pagerRef, onPageSelected } = usePager(pageLoop.length, true);
  const [savedItems, setSavedItems] = useState<ingredients[]>([]);
  const [savedMeals, setSavedMeals] = useState<MealPrep>({
    mealType: "Breakfast",
    prepTime: 0,
    servings: 0,
  });
  const {handleSubmit, isLoading, error, recipes, setRecipes} = useSubmit(savedItems);

  useEffect(() => {
    const timer = setTimeout(() => {
      hideWelcome();
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={style.container}>
      <PagesLayout 
      pagerRef={pagerRef}
      onPageSelected={onPageSelected}
      savedItems={savedItems}
      setSavedItems={setSavedItems}
      savedMeals={savedMeals}
      setSavedMeals={setSavedMeals}
      handleSubmit={handleSubmit}
      />
      {isLoading && (
        <View style={{ position: 'absolute', top: 0, left: 0, width, height, zIndex: 999 }}>
          <LoadingPage />
        </View>
      )}

      {recipes && (
          <View style={[closeBtn.overlay, { width, height }]}>
              <View style={closeBtn.header}>
                <Pressable
                    onPress={() => setRecipes(null)}
                    style={({ pressed }) => [
                        closeBtn.closeButton,
                        pressed && closeBtn.closeButtonPressed,
                    ]}
                >
                    <Text style={closeBtn.closeText}>✕  Close</Text>
                </Pressable>
              </View>
              <RecipeCards recipes={recipes} />
          </View>
      )}
      {error && (
        <View>
          <Text>{error}</Text>
        </View>
      )}
      {/* check error and recipes to show relative components */}
      {showWelcome && (
        <View style={welcomeStyle.welcomeOverlay}>
          <Text style={welcomeStyle.welcomeTitle}>Lazy Welcome</Text>
          <Text style={welcomeStyle.welcomeSubtitle}>Initializing appliances...</Text>
        </View> 
      )}
    </View>
  );
}