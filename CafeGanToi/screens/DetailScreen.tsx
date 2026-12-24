import { Text } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../types';

type DetailProps = NativeStackScreenProps<RootStackParamList, 'Detail'>;

export default function DetailScreen({ route }: DetailProps) {
    return <Text>{route.params.cafe.name}</Text>;
}