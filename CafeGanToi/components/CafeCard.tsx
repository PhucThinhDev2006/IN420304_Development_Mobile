import { Pressable, StyleSheet, Text, View } from "react-native";
import type { Cafe } from '../types';

interface CafeCardProps {
    cafe: Cafe;
    liked: boolean;
    onToggleLike: () => void;
}

export default function CafeCard({ cafe, liked, onToggleLike }: CafeCardProps) {
    return (
        <View style={styles.card}>
            <View style={{ flex: 1 }}>
                <Text style={styles.name}>{cafe.name}</Text>
                <Text style={styles.address}>{cafe.address}</Text>
                <Text style={styles.rating}>★ {cafe.rating}</Text>
            </View>
            <Pressable onPress={onToggleLike}>
                <Text style={styles.heart}>{liked ? '♥' : '♡'}</Text>
            </Pressable>
        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#fff',
        borderRadius: 12,
        padding: 16,
        marginBottom: 12,
    },
    name: {
        fontSize: 17,
        fontWeight: '600',
        color: '#6e6e73'
    },
    address: {
        marginTop: 4,
        color: '#6e6e73',
    },
    rating: {
        marginTop: 6,
        color: '#d97706',
        fontWeight: '600',
    },
    heart: {
        fontSize: 24,
        color: '#e11d48',
        paddingLeft: 12,
    },
});