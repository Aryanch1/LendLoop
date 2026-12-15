import { useRouter } from 'expo-router';
import React, { useEffect, useRef } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as Haptics from 'expo-haptics';
import { GhostButton, HubHeader, PrimaryButton, ScreenShell } from '@/components/ui';
import { LoopMark } from '@/lib/icons';
import { useApp } from '@/lib/store';
import { palette, shadows, type, useResponsive } from '@/lib/theme';

export default function LoansScreen() {
  const { items, loanIds, returnLoan, recordHistory, reuseNote, reuseTick } = useApp();
  const router = useRouter();
  const { pad, contentMaxWidth } = useResponsive();
  type ScrollHandle = { scrollTo: (opts: { y: number; animated?: boolean }) => void };
  const scrollRef = useRef<ScrollHandle | null>(null);
  const [dismissedTick, setDismissedTick] = React.useState(0);
  const banner = reuseTick > dismissedTick && reuseNote ? 'Reused from history: ' + reuseNote + '. Your loans below are updated and highlighted.' : null;
  useEffect(() => { if (reuseTick > 0) scrollRef.current?.scrollTo({ y: 0, animated: true }); }, [reuseTick]);
  const loans = items.filter((i) => loanIds.includes(i.id));
  const saveLoans = () => {
    recordHistory('My loans (' + loans.length + ' items)', 'loan', null, loans.map((l) => l.name).join(', '), loans.map((l) => l.id));
  };
  return (
    <ScreenShell><SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView ref={scrollRef as never} contentContainerStyle={[styles.content, { paddingHorizontal: pad, maxWidth: contentMaxWidth }]}>
        <HubHeader title="My Loans" />
        {banner ? <View style={styles.banner}><Text style={styles.bannerText}>{banner}</Text></View> : null}
        <View style={styles.summary}>
          <LoopMark size={52} fill={items.length ? loans.length / Math.max(1, items.length) : 0} />
          <View style={{ flex: 1 }}>
            <Text style={styles.bigNum}>{loans.length} active</Text>
            <Text style={styles.body}>borrow requests for this visit. The loop ring fills as your loans grow, and closes when everything is returned. Requests start fresh every visit.</Text>
          </View>
        </View>
        {loans.length === 0 ? (
          <>
            <Text style={styles.body}>No loans yet. Find something useful on the board and request it, and it will appear here.</Text>
            <View style={styles.gap} />
            <PrimaryButton label="Browse the board" onPress={() => router.push('/')} />
          </>
        ) : loans.map((item) => (
          <View key={item.id} style={styles.itemCard}>
            <View style={{ flex: 1 }}>
              <Text style={styles.itemLabel}>{item.name}</Text>
              <Text style={styles.body}>{item.category} · Lent by {item.owner} · {item.distance}</Text>
              <Text style={styles.body}>{item.loanDays}. Meet in a public place for the handover.</Text>
            </View>
            <Pressable onPress={() => { void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); returnLoan(item.id); setDismissedTick(reuseTick); recordHistory('Returned: ' + item.name, 'loan', item.id, 'Marked returned'); }} accessibilityRole="button" style={styles.returnBtn}>
              <Text style={styles.returnText}>Return</Text>
            </Pressable>
          </View>
        ))}
        {loans.length ? (<>
          <View style={styles.gap} />
          <PrimaryButton label="Save loans to history" onPress={saveLoans} />
          <View style={styles.gap} />
          <GhostButton label="Write a message about a loan" onPress={() => router.push('/write')} />
        </>) : null}
      </ScrollView>
    </SafeAreaView></ScreenShell>
  );
}
const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: palette.ground },
  content: { paddingTop: 10, paddingBottom: 28, alignSelf: 'center', width: '100%' },
  banner: { backgroundColor: palette.coralSoft, borderRadius: 24, padding: 14, marginBottom: 12, borderWidth: 1, borderColor: palette.coral },
  bannerText: { ...type.bodyStrong, color: palette.coralDeep },
  summary: { flexDirection: 'row', gap: 14, alignItems: 'center', backgroundColor: palette.paper, borderRadius: 24, padding: 18, borderWidth: 1, borderColor: palette.line, ...shadows.card },
  bigNum: { fontFamily: 'Outfit_800ExtraBold', fontSize: 30, color: palette.coral },
  body: { ...type.body, color: palette.body, marginTop: 4 },
  itemCard: { flexDirection: 'row', gap: 12, alignItems: 'center', backgroundColor: palette.paper, borderRadius: 24, padding: 16, marginTop: 10, borderWidth: 1, borderColor: palette.line },
  itemLabel: { ...type.bodyStrong, color: palette.ink },
  returnBtn: { minHeight: 44, justifyContent: 'center', backgroundColor: palette.tealSoft, borderRadius: 999, paddingHorizontal: 16 },
  returnText: { ...type.bodyStrong, color: palette.tealDeep },
  gap: { height: 12 },
});
