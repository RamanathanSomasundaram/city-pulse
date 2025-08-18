import AsyncStorage from "@react-native-async-storage/async-storage";
import { EventItem } from "../types";


const KEYS = {
  prefs: "cp.prefs",
  favs: "cp.favs"
};

export type Prefs = { theme?: "light" | "dark"; rtl?: boolean; biometrics?: boolean };

export async function getPrefs(): Promise<Prefs> {
  const v = await AsyncStorage.getItem(KEYS.prefs);
  return v ? JSON.parse(v) : { theme: "light", rtl: false, biometrics: false };
}
export async function setPrefs(p: Partial<Prefs>) {
  const cur = await getPrefs();
  await AsyncStorage.setItem(KEYS.prefs, JSON.stringify({ ...cur, ...p }));
}

export async function getFavorites(): Promise<EventItem[]> {
  const v = await AsyncStorage.getItem(KEYS.favs);
  return v ? JSON.parse(v) : [];
}
export async function toggleFavorite(event: EventItem): Promise<EventItem[]> {
  const favs = await getFavorites();
  const exists = favs.find(f => f.id === event.id);
  const next = exists ? favs.filter(f => f.id !== event.id) : [event, ...favs];
  await AsyncStorage.setItem(KEYS.favs, JSON.stringify(next));
  return next;
}
export async function isFavorite(id: string): Promise<boolean> {
  const favs = await getFavorites();
  return favs.some(f => f.id === id);
}
