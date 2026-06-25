import { StyleSheet } from 'react-native';
import { width, height } from '../constants/dimensions';

const formStyle = StyleSheet.create({
  overlay: {
    position: 'absolute',
    top: 0, left: 0, width, height,
    backgroundColor: 'rgba(0,0,0,0.7)',
    justifyContent: 'center', alignItems: 'center',
    zIndex: 1000,
  },
  modalContainer: {
    width: width * 0.95,
    height: height * 0.7,
    backgroundColor: '#1e1e1e',
    borderRadius: 12,
    padding: 16,
  },
  header: {
    flexDirection: 'row', justifyContent: 'space-between', marginBottom: 15,
  },
  headerTitle: { color: '#fff', fontSize: 20, fontWeight: 'bold' },
  closeText: { color: '#ff6b6b', fontSize: 16 },
  rowsScroll: { flex: 1 },
  rowContainer: {
    flexDirection: 'row', backgroundColor: '#2d2d2d', borderRadius: 8,
    padding: 8, marginBottom: 12, alignItems: 'center', position: 'relative',
  },
  input: {
    backgroundColor: '#3a3a3a', color: '#fff', borderRadius: 4,
    paddingHorizontal: 8, height: 40, marginHorizontal: 4,
  },
  unitContainer: { flexDirection: 'row', flex: 1.5, flexWrap: 'wrap', justifyContent: 'center' },
  unitButton: { padding: 4, backgroundColor: '#444', margin: 2, borderRadius: 4 },
  unitButtonActive: { backgroundColor: '#4ecdc4' },
  unitText: { color: '#fff', fontSize: 10 },
  unitTextActive: { color: '#000', fontWeight: 'bold' },
  deleteButton: { position: 'absolute', top: -5, right: -5, backgroundColor: '#ff6b6b', width: 20, height: 20, borderRadius: 10, justifyContent: 'center', alignItems: 'center' },
  deleteButtonText: { color: '#fff', fontSize: 12, fontWeight: 'bold' },
  bottomBar: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 15 },
  btn: { flex: 1, height: 45, borderRadius: 6, justifyContent: 'center', alignItems: 'center', marginHorizontal: 5 },
  btnAdd: { backgroundColor: '#444' },
  btnSave: { backgroundColor: '#4ecdc4' },
  btnText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
});

export default formStyle;