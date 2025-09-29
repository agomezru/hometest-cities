import {
  CitiesResponseSchema,
  CityRecommendationsResponseSchema,
} from "@hometest-cities/schemas";
import { apiFetch } from "./http";
export type Restaurant = { name: string; rating: number; cuisine: string };
export type Bar = { name: string; rating: number; type: string };
export type Sightseeing = { name: string; description: string };

export type Recommendations = {
  restaurants: Restaurant[];
  bars: Bar[];
  sightseeing: Sightseeing[];
};

export type CityInfo = { id: number; name: string; country: string };

export type CityRecommendationsResponse = {
  city: CityInfo;
  recommendations: Recommendations;
  modelUsed: string;
};

export async function getCities(signal?: AbortSignal) {
  const res = await apiFetch("/api/v1/cities", { signal });
  const data = await res.json();

  return CitiesResponseSchema.parse(data);
}

export async function searchCitiesApi(q: string, signal?: AbortSignal) {
  const qs = new URLSearchParams({ q });
  const res = await apiFetch(`/api/v1/cities/search?${qs.toString()}`, {
    signal,
  });
  const data = await res.json();
  return CitiesResponseSchema.parse(data);
}

export async function getCityRecommendationsApi(
  id: string | number,
  signal?: AbortSignal
): Promise<CityRecommendationsResponse> {
  const res = await apiFetch(`/api/v1/cities/${id}/recommendations`, {
    signal,
  });
  const data = await res.json();
  return CityRecommendationsResponseSchema.parse(data);
}
