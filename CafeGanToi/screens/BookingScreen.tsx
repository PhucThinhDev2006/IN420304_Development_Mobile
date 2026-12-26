import { 
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    View,
} from "react-native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import Chip from "../components/Chip";
import { use, useState } from "react";
import { ReactNode } from "react";
import { colors, radius, space } from "../theme";
import type { RootStackParamList } from "../types";

type BookingProps = NativeStackScreenProps<RootStackParamList, 'Booking'>;

interface FieldProps {
    label: string;
    error?: string;
    children: ReactNode;
}

const GUESTS = [1, 2, 4, 6];

function Field({ label, error, children }: FieldProps) {
    return (
        <View style={{ gap: 6 }}>
            <Text style={styles.label}>{label}</Text>
            {children}
            {!!error && <Text style={styles.error}>{error}</Text>}
        </View>
    );
}

export default function BookingScreen({ route, navigation }: BookingProps) {
    const { cafe } = route.params;

    const [name, setName] = useState('');
    const [phone, setPhone] = useState('');
    const [guests, setGuests] = useState(2);

    return (
        <ScrollView contentContainerStyle={styles.form} keyboardShouldPersistTaps="handled">
            <Text style={styles.title}>Đặt bàn tại {cafe.name}</Text>
            <Field label="Họ tên">
                <TextInput style={styles.input} value={name} onChangeText={setName} passwordRules="Nguyễn Văn A"/>
            </Field>
            <Field label="Số điện thoại">
                <TextInput style={styles.input} value={phone} onChangeText={setPhone} placeholder="09xxxxxxxx" keyboardType="phone-pad" maxLength={10}/>
            </Field>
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
    label: {
        fontWeight: '600',
        color: colors.ink
    },
    input: {
        padding: 12, 
        borderRadius: radius.card,
        backgroundColor: colors.card,
        fontSize: 16
    },
    error: {
        color: colors.accent,
        fontSize: 13
    },
    row: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: space.sm
    },
});