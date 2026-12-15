import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { GhostButton, HubHeader, PrimaryButton, ScreenShell } from '@/components/ui';
import { useApp } from '@/lib/store';
import { palette, shadows, type, useResponsive } from '@/lib/theme';
import { DISCLAIMER } from '@/lib/types';

export default function DetailScreen() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const { items, recordHistory, requestLoan, loanIds } = useApp();
  const router = useRouter();
  const { pad, contentMaxWidth } = useResponsive();
  const item = items.find((i) => i.id === id) ?? null;
  useEffect(() => { if (item) recordHistory('Viewed ' + item.name, 'item', item.id, item.owner + ' · ' + item.distance); }, [item, recordHistory]);
  if (!item) {
    return (
      <ScreenShell><SafeAreaView style={styles.safe} edges={['top']}>
        <ScrollView contentContainerStyle={[styles.content, { paddingHorizontal: pad, maxWidth: contentMaxWidth }]}>
          <HubHeader title="Item" />
          <View style={styles.card}><Text style={styles.title}>This item is not on the board</Text><Text style={styles.body}>It may have been cleared with the demo data. Head back to the board and pick another item.</Text><View style={styles.gap} /><PrimaryButton label="Back to the board" onPress={() => router.replace('/')} /></View>
        </ScrollView>
      </SafeAreaView></ScreenShell>
    );
  }
  const requested = loanIds.includes(item.id);
  return (
    <ScreenShell><SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={[styles.content, { paddingHorizontal: pad, maxWidth: contentMaxWidth }]}>
        <HubHeader title={item.category} />
        <View style={styles.banner}>
          <Text style={styles.bannerName}>{item.name}</Text>
          <Text style={styles.bannerMeta}>Lent by {item.owner} · {item.distance} · {item.available ? 'Available now' : 'On loan right now'}</Text>
          <Text style={styles.demoTag}>DEMO LISTING</Text>
        </View>
        <View style={styles.card}>
          <Text style={styles.subhead}>About this item</Text><Text style={styles.body}>{item.note}</Text>
          <Text style={styles.subhead}>Typical loan</Text><Text style={styles.body}>{item.loanDays}. Agree the exact return day with {item.owner} before the handover.</Text>
          <Text style={styles.subhead}>Safe handover</Text><Text style={styles.body}>Meet in a public place, check the item together, and agree what happens if it comes back damaged.</Text>
          <View style={styles.gap} />
          <PrimaryButton label={requested ? 'Requested, see My Loans' : item.available ? 'Request to borrow' : 'On loan right now'} disabled={!item.available || requested}
            onPress={() => { requestLoan(item.id); recordHistory('Borrow requested: ' + item.name, 'loan', item.id, item.owner + ' · ' + item.loanDays, [item.id]); router.push('/loans'); }} />
          <View style={styles.gap} />
          <GhostButton label="Write a kind message" onPress={() => router.push('/write')} />
          <Text style={styles.finePrint}>{DISCLAIMER}</Text>
        </View>
      </ScrollView>
    </SafeAreaView></ScreenShell>
  );
}
const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: palette.ground },
  content: { paddingTop: 10, paddingBottom: 28, alignSelf: 'center', width: '100%' },
  banner: { backgroundColor: palette.teal, borderRadius: 24, padding: 20, ...shadows.glow },
  bannerName: { fontFamily: 'Outfit_800ExtraBold', fontSize: 30, lineHeight: 36, color: '#FFFFFF' },
  bannerMeta: { ...type.body, color: '#CCFBF1', marginTop: 6 },
  demoTag: { ...type.label, color: '#FFE8D6', marginTop: 10 },
  card: { backgroundColor: palette.paper, borderRadius: 24, padding: 18, marginTop: 14, borderWidth: 1, borderColor: palette.line, ...shadows.card },
  title: { ...type.title, color: palette.ink },
  subhead: { ...type.subtitle, color: palette.ink, marginTop: 12 },
  body: { ...type.body, color: palette.body, marginTop: 6 },
  gap: { height: 12 },
  finePrint: { ...type.caption, color: palette.inkLight, marginTop: 12, lineHeight: 17 },
});
