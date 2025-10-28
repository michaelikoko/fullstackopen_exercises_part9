export const visibilityTypes = ['great', 'good', 'ok', 'poor'] as const;
export type Visibility = typeof visibilityTypes[number];

export const weatherTypes = ['sunny', 'rainy', 'cloudy', 'windy', 'stormy'] as const;
export type Weather = typeof weatherTypes[number];

export interface DiaryEntry {
  id: number;
  date: string;
  weather: Weather;
  visibility: Visibility;
  comment?  : string;
}

export type NewDiaryEntry = Omit<DiaryEntry, 'id'>;
