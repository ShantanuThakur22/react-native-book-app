import { StyleSheet, Text,  } from 'react-native';
import {Link} from 'expo-router'
import ThemedView from '../components/ThemedView';
import ThemedLogo from '../components/ThemedLogo';
import { Spacer } from '../components/Spacer';
import ThemedText from '../components/ThemedText';
export default function index() {


  return (
    <ThemedView style={styles.container}>
      <ThemedLogo/>
      <Spacer height={20}/>
      <ThemedText style={[styles.title ,{color:'purple'}]} title={true}>The Number 1</ThemedText>
      <Spacer height={10}/>
      <ThemedText >Reading list app</ThemedText>
      <Spacer/>

      <Link href='/login' style={styles.link}><ThemedText>Login Page</ThemedText></Link>
      <Link href='/register' style={styles.link}><ThemedText>Register Page</ThemedText></Link>
      <Link href='/profile' style={styles.link}><ThemedText>Profile Page</ThemedText></Link>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title:{
    fontWeight: 'bold',
    fontSize:30
  },
    
  link:{
    marginVertical:20,
    borderBottomWidth:1
  }
});
