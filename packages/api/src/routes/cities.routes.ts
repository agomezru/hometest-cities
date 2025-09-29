import { FastifyPluginAsync } from "fastify";
import citiesController from "../controllers/cities.controller";

export const citiesRoutes: FastifyPluginAsync = async (app) => {
  app.get("/cities", citiesController.getAll);
  app.get("/cities/search", citiesController.search);
  app.get("/cities/:id/recommendations", citiesController.getRecommendations);
};

export default citiesRoutes;

/*
TODO FIX ZOD VALIDATION HERE


import { FastifyPluginAsync } from "fastify";
import { type ZodTypeProvider } from "fastify-type-provider-zod";
import {
  CitiesResponseSchema,
  CityRecommendationsResponseSchema,
} from "@hometest-cities/schemas";
import citiesController from "../controllers/cities.controller";

export const citiesRoutes: FastifyPluginAsync = async (app) => {
  const f = app.withTypeProvider<ZodTypeProvider>();

  f.get(
    "/cities",
    {
      schema: {
        response: {
          200: CitiesResponseSchema,
        },
      },
    },
    citiesController.getAll
  );


  /*app.get(
    "/cities/:id/recommendations",
    {
      schema: {
        params: {
          type: "object",
          required: ["id"],
          properties: { id: { type: "string", pattern: "^\\d+$" } },
        },
        response: {
          200: zodToJsonSchema(CityRecommendationsResponseSchema),
        },
      },
    },
    citiesController.getRecommendations
  );

  app.get("/cities/:id/recommendations", citiesController.getRecommendations);
};

export default citiesRoutes; */
