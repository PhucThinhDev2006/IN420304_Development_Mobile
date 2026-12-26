import { 
    ScrollView,
    StyleSheet,
    Text 
} from "react-native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { colors, radius, space } from "../theme";
import type { RootStackParamList } from "../types";

type BookingProps = NativeStackScreenProps<RootStackParamList, 'Booking'>;

export default function BookingScreen({ route, navigation }: BookingProps) {
    const { cafe } = route.params;

    return (
        <ScrollView contentContainerStyle={styles.form} keyboardShouldPersistTaps="handled">
            <Text style={styles.title}>Đặt bàn tại {cafe.name}</Text>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    form: {
        padding: space.lg,
        gap: space.md
    },
    title: {
        fontSize: 24,
        fontWeight: '700',
        color: colors.ink
    },
});