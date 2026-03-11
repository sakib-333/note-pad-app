import { Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useSelector } from 'react-redux';
import { RootState } from '../redux/store';


export default function HomeScreen() {
  const { notes } = useSelector((state: RootState) => state.notes);
  console.log(notes);
  
  return (
    <SafeAreaView style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
    <Text style={{ fontSize: 20, fontWeight: 'bold' }}>Home</Text>
    </SafeAreaView>
  );  
}
