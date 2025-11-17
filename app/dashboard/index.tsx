import { View, Text, Button, StyleSheet } from 'react-native';
import { Link } from 'expo-router';

export default function DashboardHome() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Welcome to your Dashboard!</Text>

      <Link href="/dashboard/settings" asChild>
        <Button title="Go to Settings" />
      </Link>

      <Link href="/dashboard/help" asChild>
        <Button title="Need Help?" />
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#111' },
  text: { color: '#fff', fontSize: 20, marginBottom: 20 },
});
