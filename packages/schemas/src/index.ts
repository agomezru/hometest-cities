import { z } from "zod";

export const CitySchema = z.object({
  id: z.number(),
  name: z.string(),
  country: z.string(),
  population: z.number().min(0),
});

export const RestaurantSchema = z.object({
  name: z.string(),
  rating: z.number().min(0).max(5),
  cuisine: z.string(),
});

export const BarSchema = z.object({
  name: z.string(),
  rating: z.number().min(0).max(5),
  type: z.string(),
});

export const SightseeingSchema = z.object({
  name: z.string(),
  description: z.string(),
});

export const RecommendationsSchema = z.object({
  restaurants: z.array(RestaurantSchema),
  bars: z.array(BarSchema),
  sightseeing: z.array(SightseeingSchema),
});

export const CityRecommendationsResponseSchema = z.object({
  city: z.object({
    id: z.number(),
    name: z.string(),
    country: z.string(),
  }),
  recommendations: RecommendationsSchema,
  modelUsed: z.string(),
});

export const CitiesResponseSchema = z.array(CitySchema);

export type City = z.infer<typeof CitySchema>;
export type CitiesResponse = z.infer<typeof CitiesResponseSchema>;
export type Restaurant = z.infer<typeof RestaurantSchema>;
export type Bar = z.infer<typeof BarSchema>;
export type Sightseeing = z.infer<typeof SightseeingSchema>;
export type Recommendations = z.infer<typeof RecommendationsSchema>;
export type CityRecommendationsResponse = z.infer<
  typeof CityRecommendationsResponseSchema
>;
