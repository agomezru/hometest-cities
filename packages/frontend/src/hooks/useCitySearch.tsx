import { useCallback, useMemo, useState } from "react";
import type { City } from "../services/cities";
import { useQuery } from "@tanstack/react-query";
import { useDebounce } from "./useDebounce";
import { searchCitiesApi } from "../services/cities";

const MIN_CHARS = 2;

export function useCitySearch() {
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const debounced = useDebounce(query, 300);

  const {
    data: cities = [],
    isFetching: loading,
    error,
  } = useQuery<City[], Error>({
    queryKey: ["citySearch", debounced],
    queryFn: ({ signal }) => searchCitiesApi(debounced, signal),
    enabled: debounced.trim().length >= MIN_CHARS,
    staleTime: 60_000,
    retry: (count, e: any) =>
      e?.name !== "AbortError" && e?.code !== "ERR_CANCELED" && count < 3,
  });

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIndex((p) => Math.min(p + 1, cities.length - 1));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIndex((p) => Math.max(p - 1, -1));
      } else if (
        e.key === "Enter" &&
        selectedIndex >= 0 &&
        selectedIndex < cities.length
      ) {
        e.preventDefault();
      } else if (e.key === "Escape") {
        setSelectedIndex(-1);
      }
    },
    [cities, selectedIndex]
  );

  const handleInputChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      setQuery(e.target.value);
      setSelectedIndex(-1);
    },
    []
  );

  return {
    query,
    cities,
    loading,
    error: error ? error.message : null,
    selectedIndex,
    setSelectedIndex,
    handleInputChange,
    handleKeyDown,
    minChars: MIN_CHARS,
  };
}
