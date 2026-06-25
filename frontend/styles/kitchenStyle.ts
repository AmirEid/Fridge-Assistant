import { StyleSheet } from 'react-native';

const kitchenStyle = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    background: {
        flex: 1,
        resizeMode: 'cover'
    },
    fridge: {
        resizeMode: 'contain',
        alignSelf: 'center',
        width: 200,
    },
    stove: {
        resizeMode: 'contain',
        alignSelf: 'center',
        width: 210,
        marginTop: 50
    },
    shadowWrapper: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
        elevation: 8,
    },
    pageTitle: {
        flex: 0,
        fontSize: 24,
        fontWeight: 'bold',
        marginTop: 70,
        textAlign: 'center',
        color: '#333',
    }
});

export default kitchenStyle;
