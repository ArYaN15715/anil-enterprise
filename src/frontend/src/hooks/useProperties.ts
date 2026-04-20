import { useQuery } from "@tanstack/react-query";
import { FALLBACK_PROPERTIES } from "../data/properties";
import type { Property } from "../types/property";

export function useProperties() {
  return useQuery<Property[]>({
    queryKey: ["properties"],
    queryFn: async () => FALLBACK_PROPERTIES,
    initialData: FALLBACK_PROPERTIES,
    staleTime: Number.POSITIVE_INFINITY,
  });
}

export function useFeaturedProperties() {
  const { data: all = FALLBACK_PROPERTIES } = useProperties();
  return {
    data: all.filter((p) => p.isFeatured),
    isLoading: false,
  };
}

export function usePropertyById(id: bigint | undefined) {
  return useQuery<Property | undefined>({
    queryKey: ["property", id?.toString()],
    queryFn: async () => {
      if (id === undefined) return undefined;
      return FALLBACK_PROPERTIES.find((p) => p.id === id);
    },
    enabled: id !== undefined,
  });
}
