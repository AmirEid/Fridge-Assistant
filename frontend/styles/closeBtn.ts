import { StyleSheet } from 'react-native';

const closeBtn = StyleSheet.create({
    overlay: {
        position: 'absolute',
        top: 0,
        left: 0,
        zIndex: 998,
        backgroundColor: '#1e1e1e',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'flex-end',
        paddingHorizontal: 20,
        paddingTop: 55,
        paddingBottom: 10,
    },
    closeButton: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#2d2d2d',
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: '#ff6b6b',
    },
    closeButtonPressed: {
        backgroundColor: '#333',
    },
    closeText: {
        color: '#ff6b6b',
        fontSize: 14,
        fontWeight: '600',
    },
});

export default closeBtn;