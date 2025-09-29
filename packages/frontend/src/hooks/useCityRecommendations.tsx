import { useQuery } from "@tanstack/react-query";
import {
  getCityRecommendationsApi,
  CityRecommendationsResponse,
} from "../services/cities";

export function useCityRecommendations(id?: string) {
  return useQuery<CityRecommendationsResponse, Error>({
    queryKey: ["cityRecommendations", id],
    queryFn: ({ signal }) => getCityRecommendationsApi(id!, signal),
    enabled: !!id,
    staleTime: 45 * 60_000,
    refetchOnWindowFocus: false,
    retry: (count, err: any) =>
      err?.name !== "AbortError" && err?.code !== "ERR_CANCELED" && count < 3,
  });
}
