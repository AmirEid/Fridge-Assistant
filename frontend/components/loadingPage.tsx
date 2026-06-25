import { View, Text, ActivityIndicator, StyleSheet } from 'react-native';
import style from '../styles/loadingPage'

// Renders a dedicated layout featuring an ActivityIndicator to inform users 
// that an AI generation job is actively executing.

export default function LoadingPage() {
    return (
        <View style={ style.container }>
            <ActivityIndicator size="large"color="#4ecdc4" />
            <Text style={style.text}>Fetching your recipes...</Text>
        </View>
    );
}