import { ScrollView } from 'react-native';
import CafeCard from '../components/CafeCard';
import { CAFES } from '../data/cafes';
import { useFavorites } from '../context/FavoritesContext';
import { colors, space } from '../theme';

export default function HomeScreen() {
    const { isFavorite, toggle} = useFavorites();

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
            />
            ))}
        </ScrollView>
    );
}