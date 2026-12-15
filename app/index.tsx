import { useRouter } from 'expo-router';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Pressable, RefreshControl, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as Haptics from 'expo-haptics';
import { Chip, FadeIn, LoopRefresh, ScreenShell } from '@/components/ui';
import { LoopMark } from '@/lib/icons';
import { useApp } from '@/lib/store';
import { palette, shadows, type, useResponsive } from '@/lib/theme';
import { CATEGORIES, DEMO_NOTE, type Item } from '@/lib/types';

export function ItemCard({ item, index, highlighted, onPress }: { item: Item; index: number; highlighted?: boolean; onPress?: () => void }) {
  const router = useRouter();
  const go = () => { void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); if (onPress) onPress(); else router.push({ pathname: '/detail', params: { id: item.id } } as never); };
  return (
    <FadeIn index={index}>
      <Pressable onPress={go} accessibilityRole="button" accessibilityLabel={item.name} style={[styles.card, highlighted && styles.cardHighlighted]}>
        <View style={styles.cardHead}>
          <View style={{ flex: 1 }}>
            <Text style={styles.cardTitle}>{item.name}</Text>
            <Text style={styles.cardMeta}>{item.category} · {item.owner} · {item.distance}</Text>
          </View>
          <View style={[styles.pill, { backgroundColor: item.available ? palette.tealSoft : palette.coralSoft }]}>
            <Text style={[styles.pillText, { color: item.available ? palette.tealDeep : palette.coralDeep }]}>{item.available ? 'Available' : 'On loan'}</Text>
          </View>
        </View>
        <Text style={styles.cardBody}>{item.note}</Text>
        <Text style={styles.loanLine}>{item.loanDays}</Text>
        <View style={styles.demoRow}><Text style={styles.demoTag}>DEMO</Text></View>
      </Pressable>
    </FadeIn>
  );
}

export default function BoardScreen() {
  const { items, focusItemId, setFocusItem } = useApp();
  const router = useRouter();
  const { pad, contentMaxWidth, twoPane } = useResponsive();
  const [filter, setFilter] = useState<'all' | Item['category']>('all');
  const [refreshing, setRefreshing] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  type ScrollHandle = { scrollTo: (opts: { y: number; animated?: boolean }) => void };
  const scrollRef = useRef<ScrollHandle | null>(null);
  const onRefresh = () => { setRefreshing(true); setTimeout(() => setRefreshing(false), 900); };
  useEffect(() => { if (focusItemId) { scrollRef.current?.scrollTo({ y: 0, animated: true }); } }, [focusItemId]);
  const shown = useMemo(() => items.filter((i) => filter === 'all' || i.category === filter), [items, filter]);
  const availableCount = useMemo(() => items.filter((i) => i.available).length, [items]);
  const selected = useMemo(() => items.find((i) => i.id === (selectedId ?? focusItemId)) ?? null, [items, selectedId, focusItemId]);
  const list = (
    <>
      {shown.length === 0 ? (
        <View style={styles.empty}><Text style={styles.emptyTitle}>Nothing in this category yet</Text><Text style={styles.cardBody}>Try another category, or check back after a neighbour lists something new.</Text></View>
      ) : shown.map((item, i) => (
        <ItemCard key={item.id} item={item} index={i} highlighted={focusItemId === item.id}
          onPress={twoPane ? () => { setSelectedId(item.id); setFocusItem(item.id); } : undefined} />
      ))}
    </>
  );
  const detailPane = selected ? (
    <View style={[styles.card, styles.pane]}>
      <Text style={styles.cardTitle}>{selected.name}</Text>
      <Text style={styles.cardMeta}>{selected.category} · {selected.owner} · {selected.distance} · DEMO</Text>
      <Text style={styles.cardBody}>{selected.note}</Text>
      <Text style={styles.loanLine}>{selected.available ? 'Available now' : 'On loan right now'} · {selected.loanDays}</Text>
      <Pressable onPress={() => router.push({ pathname: '/detail', params: { id: selected.id } } as never)} accessibilityRole="button" style={styles.paneLink}>
        <Text style={styles.paneLinkText}>Open full details</Text>
      </Pressable>
    </View>
  ) : (
    <View style={[styles.card, styles.pane]}><Text style={styles.cardBody}>Pick an item on the board to see it here.</Text></View>
  );
  return (
    <ScreenShell>
      <SafeAreaView style={styles.safe} edges={['top']}>
        <ScrollView ref={scrollRef as never} refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={palette.coral} />}
          contentContainerStyle={[styles.content, { paddingHorizontal: pad, maxWidth: contentMaxWidth }]}>
          <View style={styles.heroRow}>
            <View style={{ flex: 1 }}>
              <Text style={styles.kicker}>LENDLOOP · NEIGHBOUR BOARD</Text>
              <Text style={styles.hero}>Borrow it from next door.</Text>
              <Text style={styles.intro}>Everyday things neighbours lend each other: tools, ladders, chairs, games and kitchen gear, without buying new.</Text>
            </View>
            <LoopRefresh active={refreshing} onPress={onRefresh} />
          </View>
          <View style={styles.stackHero}>
            <View style={[styles.stackCard, styles.stackBack]} />
            <View style={[styles.stackCard, styles.stackMid]} />
            <View style={[styles.stackCard, styles.stackFront]}>
              <LoopMark size={40} fill={refreshing ? 1 : 0.65} />
              <View style={{ flex: 1 }}>
                <Text style={styles.stackNum}>{availableCount} of {items.length} items free to borrow</Text>
                <Text style={styles.stackLabel}>The loop ring closes when a loan comes back home.</Text>
              </View>
            </View>
          </View>
          <Text style={styles.demoNote}>{DEMO_NOTE}</Text>
          <View style={styles.chipRow}>
            <Chip label="All items" selected={filter === 'all'} onPress={() => setFilter('all')} />
            {CATEGORIES.map((c) => (<Chip key={c} label={c} selected={filter === c} onPress={() => setFilter(c)} />))}
          </View>
          {focusItemId ? <Text style={styles.highlightNote}>Highlighted from your history below. Tap a card for full details.</Text> : null}
          {twoPane ? (
            <View style={styles.twoPane}><View style={{ flex: 1 }}>{list}</View><View style={{ flex: 1 }}>{detailPane}</View></View>
          ) : list}
        </ScrollView>
      </SafeAreaView>
    </ScreenShell>
  );
}
const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: palette.ground },
  content: { paddingTop: 10, paddingBottom: 28, alignSelf: 'center', width: '100%' },
  heroRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 12 },
  kicker: { ...type.label, color: palette.coralDeep },
  hero: { fontFamily: 'Outfit_800ExtraBold', fontSize: 40, lineHeight: 46, color: palette.tealDeep, marginTop: 6 },
  intro: { ...type.body, color: palette.body, marginTop: 8 },
  stackHero: { marginTop: 20, height: 108 },
  stackCard: { position: 'absolute', left: 0, right: 0, borderRadius: 24 },
  stackBack: { top: 0, height: 84, backgroundColor: palette.tealSoft, transform: [{ rotate: '-1.6deg' }] },
  stackMid: { top: 8, height: 88, backgroundColor: palette.coralSoft, transform: [{ rotate: '1.2deg' }] },
  stackFront: { top: 16, height: 92, backgroundColor: palette.paper, borderWidth: 1, borderColor: palette.line, flexDirection: 'row', alignItems: 'center', gap: 14, paddingHorizontal: 18, ...shadows.card },
  stackNum: { fontFamily: 'Outfit_800ExtraBold', fontSize: 19, lineHeight: 24, color: palette.ink },
  stackLabel: { ...type.caption, color: palette.inkSoft, marginTop: 3 },
  demoNote: { ...type.caption, color: palette.inkSoft, marginTop: 14, lineHeight: 17 },
  chipRow: { flexDirection: 'row', flexWrap: 'wrap', marginTop: 14 },
  highlightNote: { ...type.bodyStrong, color: palette.coralDeep, marginTop: 6 },
  card: { backgroundColor: palette.paper, borderRadius: 24, padding: 18, marginTop: 14, borderWidth: 1, borderColor: palette.line, ...shadows.card },
  cardHighlighted: { borderColor: palette.coral, borderWidth: 2 },
  cardHead: { flexDirection: 'row', gap: 10, alignItems: 'flex-start' },
  cardTitle: { ...type.subtitle, color: palette.ink },
  cardMeta: { ...type.caption, color: palette.inkSoft, marginTop: 3 },
  cardBody: { ...type.body, color: palette.body, marginTop: 8 },
  loanLine: { ...type.bodyStrong, color: palette.teal, marginTop: 8 },
  pill: { borderRadius: 999, paddingVertical: 5, paddingHorizontal: 11 },
  pillText: { fontSize: 11, fontWeight: '800' },
  demoRow: { marginTop: 10 },
  demoTag: { ...type.label, color: palette.coralDeep },
  empty: { backgroundColor: palette.paper, borderRadius: 24, padding: 20, marginTop: 14 },
  emptyTitle: { ...type.subtitle, color: palette.ink },
  twoPane: { flexDirection: 'row', gap: 16, alignItems: 'flex-start' },
  pane: { marginTop: 14 },
  paneLink: { marginTop: 12, minHeight: 44, justifyContent: 'center' },
  paneLinkText: { ...type.bodyStrong, color: palette.coral },
});
