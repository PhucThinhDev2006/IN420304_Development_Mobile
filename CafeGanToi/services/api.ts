
import { CAFES } from "../data/cafes";
import type { Cafe } from "../types";

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function fetchCafes(): Promise<Cafe[]> {
    await wait(900);
    return CAFES;
}

interface CafePage {
    items: Cafe[];
    totalPages: number;
}

export const PAGE_SIZE = 4;

export async function fetchCafesPage(page: number): Promise<CafePage> {
    await wait(900);
    const start = (page - 1) * PAGE_SIZE;
    return {
        items: CAFES.slice(start, start + PAGE_SIZE),
        totalPages: Math.ceil(CAFES.length/PAGE_SIZE),
    };
}