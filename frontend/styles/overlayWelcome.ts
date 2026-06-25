import { StyleSheet } from 'react-native';
import { width, height } from '../constants/dimensions';

const welcomeStyle = StyleSheet.create({
    welcomeOverlay: {
    position: 'absolute', // This rips the view out of the normal layout flow and floats it
    top: 0,
    left: 0,
    width: width,
    height: height,
    // Use 'rgba' for transparency: Red, Green, Blue, Alpha (Opacity)
    // 0.5 means 50% see-through black. Use 'rgba(0,0,0,0)' for 100% crystal clear.
    backgroundColor: 'rgba(0, 0, 0, 0.6)', 
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 999, // Guarantees it stays stacked on top of everything else
  },
  welcomeTitle: {
    color: '#ffffff',
    fontSize: 32,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  welcomeSubtitle: {
    color: '#dddddd',
    fontSize: 16,
    marginTop: 8,
  }
});

export default welcomeStyle;