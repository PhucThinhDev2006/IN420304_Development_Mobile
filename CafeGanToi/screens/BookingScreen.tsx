import { 
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    View,
} from "react-native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { useState } from "react";
import { ReactNode } from "react";
import { colors, radius, space } from "../theme";
import type { RootStackParamList } from "../types";

type BookingProps = NativeStackScreenProps<RootStackParamList, 'Booking'>;

interface FieldProps {
    label: string;
    error?: string;
    children: ReactNode;
}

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

    return (
        <ScrollView contentContainerStyle={styles.form} keyboardShouldPersistTaps="handled">
            <Text style={styles.title}>Đặt bàn tại {cafe.name}</Text>
            <Field label="Họ tên">
                <TextInput style={styles.input} value={name} onChangeText={setName} passwordRules="Nguyễn Văn A"/>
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
    
});