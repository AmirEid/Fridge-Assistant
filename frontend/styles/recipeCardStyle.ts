import { StyleSheet } from 'react-native';
import { width} from '../constants/dimensions';

const stylesCards = StyleSheet.create({
    card: {
        width,
        flex: 1,
        backgroundColor: '#1e1e1e',
        paddingTop: 20,
    },
    scroll: {
        paddingHorizontal: 24,
        paddingBottom: 40,
        alignItems: 'center',
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#ffffff',
        textAlign: 'center',
        marginBottom: 12,
    },
    desc: {
        fontSize: 15,
        color: '#aaaaaa',
        textAlign: 'center',
        lineHeight: 22,
        marginBottom: 8,
    },
    time: {
        fontSize: 14,
        color: '#4ecdc4',
        textAlign: 'center',
        marginBottom: 4,
    },
    divider: {
        width: '100%',
        height: 1,
        backgroundColor: '#333333',
        marginVertical: 20,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '600',
        color: '#4ecdc4',
        textAlign: 'center',
        marginBottom: 10,
        alignSelf: 'flex-start',
    },
    body: {
        fontSize: 14,
        color: '#cccccc',
        lineHeight: 22,
        alignSelf: 'flex-start',
    },
});

export default stylesCards;