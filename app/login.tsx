import { View, Text, Button, StyleSheet, TextInput } from 'react-native';
import { Link, useRouter } from 'expo-router';

export default function LoginScreen() {
  const router = useRouter();

  const handleLogin = () => {
    // Normally you'd verify user here
    router.push('/dashboard');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Login</Text>

      <TextInput placeholder="Email" style={styles.input} placeholderTextColor="#999" />
      <TextInput placeholder="Password" style={styles.input} placeholderTextColor="#999" secureTextEntry />

      <Button title="Login" onPress={handleLogin} />

      <Link href="/signup" style={styles.link}>
        <Text style={styles.linkText}>Don’t have an account? Sign Up</Text>
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#000' },
  title: { color: '#fff', fontSize: 24, marginBottom: 30 },
  input: { width: '80%', backgroundColor: '#222', color: '#fff', padding: 10, marginBottom: 10, borderRadius: 6 },
  link: { marginTop: 20 },
  linkText: { color: '#0af' },
});
