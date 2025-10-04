import React from 'react';
import { SafeAreaView, View, Text, FlatList, TouchableOpacity, StyleSheet, Linking, Alert } from 'react-native';
import Constants from 'expo-constants';

const SUBJECTS = [
  { id: '1', title: 'Математика', time: '10:00 — 11:30', link: 'https://t.me/example' },
  { id: '2', title: 'Програмування', time: '12:00 — 13:30', link: 'https://discord.gg/example' },
  { id: '3', title: 'Англійська', time: '14:00 — 15:30', link: 'https://t.me/example' },
];

export default function App() {
  const openLink = async (url) => {
    try {
      const supported = await Linking.canOpenURL(url);
      const final = supported ? url : (url.startsWith('http') ? url : `https://${url}`);
      await Linking.openURL(final);
    } catch (e) {
      Alert.alert('Помилка', String(e));
    }
  };

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <View style={styles.left}>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.time}>{item.time}</Text>
      </View>
      <TouchableOpacity style={styles.joinBtn} onPress={() => openLink(item.link)}>
        <Text style={styles.joinText}>Приєднатись</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Розклад КС11 • предметів</Text>
        <Text style={styles.headerSub}>Вибери предмет та натисни «Приєднатись»</Text>
        <Text style={styles.buildInfo}>Build: {Constants.manifest?.version ?? '1.0.0'}</Text>
      </View>

      <FlatList
        data={SUBJECTS}
        keyExtractor={(i) => i.id}
        renderItem={renderItem}
        contentContainerStyle={{ padding: 16 }}
      />

      <View style={styles.footer}>
        <Text style={styles.footerText}>© Розклад КС11 — демо</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0f1222' },
  header: { padding: 20, alignItems: 'center' },
  headerTitle: { color: '#e8eaf6', fontSize: 20, fontWeight: '700' },
  headerSub: { color: '#b6b9d6', marginTop: 6 },
  buildInfo: { color: '#b6b9d6', marginTop: 6, fontSize: 12 },
  card: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', backgroundColor: '#161a2f', padding: 14, borderRadius: 12, marginBottom: 12 },
  left: { flex: 1, paddingRight: 12 },
  title: { color: '#e8eaf6', fontSize: 16, fontWeight: '600' },
  time: { color: '#b6b9d6', marginTop: 4 },
  joinBtn: { backgroundColor: '#5a67f2', paddingVertical: 10, paddingHorizontal: 16, borderRadius: 10 },
  joinText: { color: 'white', fontWeight: '700' },
  footer: { padding: 12, alignItems: 'center' },
  footerText: { color: '#b6b9d6' }
});
