import { useState } from 'react';
import { StyleSheet, Text, ScrollView, View, useWindowDimensions } from "react-native";
import CafeCard from "./components/CafeCard";
import type { Cafe } from './types';
import { colors, radius, space } from './theme';

const CAFES: Cafe[] = [
  { id: '1', name: 'Hoa Sen Coffee', address: '12 Đường Sen', rating: 4.6 },
  { id: '2', name: 'Góc Phố', address: '34 Đường Phố', rating: 4.2 },
  { id: '3', name: 'Mộc Cà Phê', address: '5 Hẻm Mộc', rating: 4.8 },
  { id: '4', name: 'Nắng Sớm', address: '78 Đường Nắng', rating: 4.4 },
];

export default function App() {
  const [likedIds, setLikedIds] = useState<string[]>([]);
  const { width } = useWindowDimensions();
  const wide = width >= 600;

  function toggleLike(id: string) {
    setLikedIds((prev) => 
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  }

  return (
    <ScrollView style={{ backgroundColor: colors.bg }} contentContainerStyle={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Cà phê gần tôi</Text>
      </View>

      <View style={styles.pill}>
          <Text style={styles.pillText}>♥ {likedIds.length}</Text>
      </View>

      <View style={styles.grid}>
      <Text style={styles.sub}>Đã thích: {likedIds.length}</Text>
        {CAFES.map((cafe) => (
          <CafeCard
          key={cafe.id}
          cafe={cafe}
          liked={likedIds.includes(cafe.id)}
          onToggleLike={() => toggleLike(cafe.id)}
          />
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
    paddingTop: 64,
    backgroundColor: '#f5f5f7',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: space.lg,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
  },
  sub: {
    marginTop: 4,
    marginBottom: 16,
    color: '#6e6e73',
  },
  pill: {
    paddingHorizontal: space.md,
    paddingVertical: space.sm,
    borderRadius: radius.pill,
    backgroundColor: colors.card,
  },
  pillText: { 
    color: colors.accent, 
    fontWeight: '600' 
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: space.md,
  }
});