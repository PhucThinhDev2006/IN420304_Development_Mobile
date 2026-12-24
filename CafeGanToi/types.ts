import type { NavigatorScreenParams } from "@react-navigation/native";

export interface Cafe {
    id: string;
    name: string;
    address: string;
    rating: number;
    price: string;
    tags: string[];
    lat: number;
    lng: number;
    desc: string;

    ratingCounts: number[];
}

export type RootStackParamList = {
    Home: undefined;
    Detail: { cafe: Cafe };
};

export type TabParamList = {
    Explore: NavigatorScreenParams<RootStackParamList>;
    Favorites: undefined;
    Profile: undefined;
};