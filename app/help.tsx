import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { GlassCard, HubHeader, ScreenShell } from '@/components/ui';
import { palette, type, useResponsive } from '@/lib/theme';
import { DISCLAIMER } from '@/lib/types';

const QA = [
  { q: 'How does borrowing on LendLoop work?', a: 'Find an item on the board, open it, and request to borrow. Agree the return day with the owner, meet in a public place for the handover, and mark the loan returned in My Loans when it goes back.' },
  { q: 'Are these real items and neighbours?', a: 'Not yet. Every listing on this board is demo data, labelled DEMO, with owners shown by first name only, so you can see how LendLoop works before a real board opens.' },
  { q: 'How do I borrow safely?', a: 'Meet in a public place, check the item together before and after the loan, agree the return day in writing, and never pay a deposit to a stranger. LendLoop gives general guidance only.' },
  { q: 'Does LendLoop send my message?', a: 'Never. The message writer only drafts a kind borrow request, a thank you or a return reminder. You copy, edit and send it yourself, in your own words, wherever you choose.' },
  { q: 'What if something comes back damaged?', a: 'Talk to the owner first, kindly and early. Agreeing the item condition together at handover, with a quick photo, prevents most disagreements before they start.' },
];
export default function HelpScreen() {
  const { pad, contentMaxWidth } = useResponsive();
  return (
    <ScreenShell><SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={[styles.content, { paddingHorizontal: pad, maxWidth: contentMaxWidth }]}>
        <HubHeader title="Help" />
        <Text style={styles.finePrint}>{DISCLAIMER}</Text>
        {QA.map((item) => (
          <View key={item.q} style={styles.gapWrap}><GlassCard><Text style={styles.q}>{item.q}</Text><Text style={styles.body}>{item.a}</Text></GlassCard></View>
        ))}
      </ScrollView>
    </SafeAreaView></ScreenShell>
  );
}
const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: palette.ground },
  content: { paddingTop: 10, paddingBottom: 28, alignSelf: 'center', width: '100%' },
  q: { ...type.subtitle, color: palette.ink },
  body: { ...type.body, color: palette.body, marginTop: 6 },
  finePrint: { ...type.caption, color: palette.inkLight, marginBottom: 6, lineHeight: 17 },
  gapWrap: { marginTop: 12 },
});
