import { useCallback, useEffect, useMemo, useState } from 'react';
import { 
    FlatList,
    Pressable,
    RefreshControl,
    StyleSheet,
    Text,
    TextInput,
    View,
} from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import CafeCard from '../components/CafeCard';
import Chip from '../components/Chip';
import FeaturedCarousel from '../components/FeaturedCarousel';
import ProgressBar from '../components/ProgressBar';
import SkeletonCard from '../components/SkeletonCard';
import { fetchCafesPage } from '../services/api';
import useUserLocation from '../hooks/useUserLocation';
import { useFavorites } from '../context/FavoritesContext';
import { TAGS } from '../data/cafes';
import { colors, space, radius } from '../theme';
import type { Cafe, RootStackParamList } from '../types';

type HomeProps = NativeStackScreenProps<RootStackParamList, 'Home'>
type SortBy = 'rating' | 'name';

export default function HomeScreen({ navigation }: HomeProps) {
    const { isFavorite, toggle} = useFavorites();
    const { coords } = useUserLocation();
    const [cafes, setCafes] = useState<Cafe[]>([]);
    const [loading, setLoading] = useState(true);
    const[progress, setProgress] = useState(0);
    const [refreshing, setRefreshing] = useState(false);
    const [error, setError] = useState<string|null>(null);
    const[query, setQuery] = useState('');
    const [tag, setTag] = useState<string|null>(null);
    const [sortBy, setSortBy] = useState<SortBy>('rating');

    const load = useCallback(async (isRefresh = false) => {
        try {
            isRefresh ? setRefreshing(true) : setLoading(true);
            setError(null);
            setProgress(0);
            let page = 1;
            let totalPages = 1;
            let all: Cafe[] = [];
            while(page <= totalPages) {
                const res = await fetchCafesPage(page);
                totalPages = res.totalPages;
                all = [...all, ...res.items];
                setCafes(all);
                setProgress(page/totalPages);
                setLoading(false);
                page += 1;
            }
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

    const visible = useMemo(() => {
        const q = query.trim().toLocaleLowerCase();
        let list = cafes.filter((c) => c.name.toLocaleLowerCase().includes(q));
        if(tag) {
            list = list.filter((c) => c.tags.includes(tag));
        }
        const byRating = (a: Cafe, b: Cafe) => b.rating - a.rating;
        const byName = (a: Cafe, b: Cafe) => a.name.localeCompare(b.name, 'vi');
        return [...list].sort(sortBy === 'rating' ? byRating:byName);
    }, [cafes, query, tag, sortBy]);

    const featured = useMemo(
        () => [...cafes].sort((a, b) => b.rating - a.rating).slice(0, 4),
        [cafes]
    );

    if(!loading) {
        return (
            <View style={[styles.list, { backgroundColor: colors.bg, flex: 1 }]}>
                {[1, 2, 3, 4].map((i) => <SkeletonCard key={i} />)}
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

    const header = (
        <view style={styles.header}>
            {progress < 1 && (
                <View style={{ gap: 6 }}>
                    <ProgressBar value={progress} />
                    <Text style={styles.progressText}>Đang tải {Math.round(progress * 100)}%</Text>
                </View>
            )}
            <FeaturedCarousel items={featured} />
            <TextInput style={styles.search} placeholder='Tìm quán..' value={query} onChangeText={setQuery} clearButtonMode='while-editing'/>
            <View style={styles.row}>
                {TAGS.map((t) => (
                    <Chip key={t} label={t} active={tag === t} onPress={() => setTag(tag === t ? null: t)}/>
                ))}
            </View>
            <View style={styles.row}>
                <Chip label="Điểm cao" active={sortBy === 'rating'} onPress={() => setSortBy('rating')}/>
                <Chip label="Tên A-Z" active={sortBy === 'name'} onPress={() => setSortBy('name')}/>
            </View>
        </view>
    );

    return (
        <FlatList style={{ backgroundColor: colors.bg }} contentContainerStyle={styles.list} data={visible} keyExtractor={(item) => item.id} renderItem={({ item }) => (
            <CafeCard
                cafe={item}
                liked={isFavorite(item.id)}
                onToggleLike={() => toggle(item.id)}
                onPress={() => navigation.navigate('Detail', { cafe: item })}
            />
        )}
        ListEmptyComponent={header}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={() => load(true)}/>}
        keyboardShouldPersistTaps="handled"
        />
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
    list: { 
        padding: space.md, 
        gap: space.md 
    },
    empty: { 
        textAlign: 'center', 
        color: colors.mute, 
        marginTop: 40, 
        fontSize: 16 
    },
    header: {
        gap: space.md,
        marginBottom: space.sm
    },
    search: {
        padding: 12,
        borderRadius: radius.card,
        backgroundColor: colors.card,
        fontSize: 16
    },
    row: {
        flexDirection: 'row',
        flexWrap: 'wrap', 
        gap: space.sm
    },
    progressText: {
        color: colors.mute,
        fontSize: 13
    },
});