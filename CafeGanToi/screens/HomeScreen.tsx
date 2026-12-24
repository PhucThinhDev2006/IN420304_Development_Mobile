import { useCallback, useEffect, useMemo, useState } from 'react';
import { 
    ActivityIndicator,
    Pressable,
    ScrollView, 
    StyleSheet,
    Text,
    View,
} from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import CafeCard from '../components/CafeCard';
import { CAFES } from '../data/cafes';
import { fetchCafes } from '../services/api';
import { useFavorites } from '../context/FavoritesContext';
import { colors, space, radius } from '../theme';
import type { Cafe, RootStackParamList } from '../types';

type HomeProps = NativeStackScreenProps<RootStackParamList, 'Home'>

export default function HomeScreen({ navigation }: HomeProps) {
    const { isFavorite, toggle} = useFavorites();
    const [cafes, setCafes] = useState<Cafe[]>([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [error, setError] = useState<string|null>(null);

    const load = useCallback(async (isRefresh = false) => {
        try {
            isRefresh ? setRefreshing(true) : setLoading(true);
            setError(null);
            setCafes(await fetchCafes());
        } catch (e) {
            setError('Không tải được dữ liệu.');
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    }, []);

    useEffect(() => {
        load();
    }, [load]);

    if(!loading) {
        return (
            <View style={styles.center}>
                <ActivityIndicator size="large" color={colors.brand}/>
            </View>
        );
    }

    if(error) {
        return (
            <View style={styles.center}>
                <Text style={styles.errorText}>{error}</Text>
                <Pressable style={styles.retry} onPress={() => load()}>
                    <Text style={styles.retryText}>Thử lại</Text>
                </Pressable>
            </View>
        );
    }

    return (
        <ScrollView style={{ backgroundColor: colors.bg}} 
        contentContainerStyle={{ padding: space.md, gap: space.md }}
        >
            {CAFES.map((cafe) => (
                <CafeCard
                key={cafe.id}
                cafe={cafe}
                liked={isFavorite(cafe.id)}
                onToggleLike={() => toggle(cafe.id)}
                onPress={() => navigation.navigate('Detail', { cafe })}
            />
            ))}
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    center: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: colors.bg
    },
    errorText: {
        fontSize: 16, 
        color: colors.mute
    },
    retry: {
        marginTop: space.md,
        paddingHorizontal: 20, 
        paddingVertical: 10,
        borderRadius: radius.pill,
        backgroundColor: colors.brand
    },
    retryText: {
        color: '#fff',
        fontWeight: '600'
    },
});