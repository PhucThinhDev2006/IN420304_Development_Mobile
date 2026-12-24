
import { CAFES } from "../data/cafes";
import type { Cafe } from "../types";

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function fetchCafes(): Promise<Cafe[]> {
    await wait(900);
    return CAFES;
}