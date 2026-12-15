import { useRouter } from 'expo-router';
import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { GhostButton, HubHeader, ScreenShell } from '@/components/ui';
import { useApp } from '@/lib/store';
import { palette, shadows, type, useResponsive } from '@/lib/theme';
import { dateLabel, timeLabel } from '@/lib/types';

export default function HistoryScreen() {
  const { history, reuseHistory, clearHistory } = useApp();
  const router = useRouter();
  const { pad, contentMaxWidth } = useResponsive();
  const reuse = (h: (typeof history)[number]) => {
    reuseHistory(h);
    if (h.kind === 'loan') router.push('/loans');
    else if (h.kind === 'message') router.push('/write');
    else router.push('/');
  };
  return (
    <ScreenShell><SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={[styles.content, { paddingHorizontal: pad, maxWidth: contentMaxWidth }]}>
        <HubHeader title="History" />
        <Text style={styles.body}>Items you viewed, loans you requested and messages you drafted. Tap one to reuse it, the change is shown and highlighted where it lands. Clear history any time in Settings.</Text>
        {history.length === 0 ? (
          <View style={styles.card}><Text style={styles.cardTitle}>No history yet</Text><Text style={styles.body}>Open an item, request a loan or draft a message and it will appear here for one tap reuse.</Text></View>
        ) : history.map((h) => (
          <Pressable key={h.id} onPress={() => reuse(h)} accessibilityRole="button" style={styles.card}>
            <Text style={styles.cardTitle}>{h.title}</Text>
            <Text style={styles.body}>{dateLabel(h.at)} · {timeLabel(h.at)}{h.detail ? ' · ' + h.detail : ''}</Text>
            <Text style={styles.reuse}>Use again</Text>
          </Pressable>
        ))}
        {history.length ? (<><View style={styles.gap} /><GhostButton label="Clear history" onPress={clearHistory} /></>) : null}
      </ScrollView>
    </SafeAreaView></ScreenShell>
  );
}
const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: palette.ground },
  content: { paddingTop: 10, paddingBottom: 28, alignSelf: 'center', width: '100%' },
  body: { ...type.body, color: palette.body, marginTop: 6 },
  card: { backgroundColor: palette.paper, borderRadius: 24, padding: 18, marginTop: 12, borderWidth: 1, borderColor: palette.line, ...shadows.card },
  cardTitle: { ...type.subtitle, color: palette.ink },
  reuse: { ...type.bodyStrong, color: palette.coral, marginTop: 8 },
  gap: { height: 12 },
});
