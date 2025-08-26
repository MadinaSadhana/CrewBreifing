import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, integer, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  name: text("name").notNull(),
  pilotId: text("pilot_id").notNull(),
  picture: text("picture"),
});

export const flights = pgTable("flights", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  flightNumber: text("flight_number").notNull(),
  aircraft: text("aircraft").notNull(),
  status: text("status").notNull(),
  duration: text("duration").notNull(),
  departureCode: text("departure_code").notNull(),
  departureCity: text("departure_city").notNull(),
  departureTime: text("departure_time").notNull(),
  departureGate: text("departure_gate").notNull(),
  arrivalCode: text("arrival_code").notNull(),
  arrivalCity: text("arrival_city").notNull(),
  arrivalTime: text("arrival_time").notNull(),
  arrivalGate: text("arrival_gate").notNull(),
  userId: varchar("user_id").references(() => users.id),
  flightDate: text("flight_date").notNull(),
});

export const weatherData = pgTable("weather_data", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  location: text("location").notNull(),
  temperature: text("temperature").notNull(),
  condition: text("condition").notNull(),
  visibility: text("visibility"),
  wind: text("wind"),
  humidity: text("humidity"),
  pressure: text("pressure"),
  dewPoint: text("dew_point"),
  uvIndex: text("uv_index"),
  cloudCover: text("cloud_cover"),
  sunrise: text("sunrise"),
  sunset: text("sunset"),
  feelsLike: text("feels_like"),
  isDestination: boolean("is_destination").default(false),
  userId: varchar("user_id").references(() => users.id),
});

export const trafficData = pgTable("traffic_data", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  destination: text("destination").notNull(),
  duration: text("duration").notNull(),
  status: text("status").notNull(),
  distance: text("distance"),
  route: text("route"),
  incidents: text("incidents"),
  alternativeRoute: text("alternative_route"),
  alternativeDuration: text("alternative_duration"),
  publicTransitOption: text("public_transit_option"),
  publicTransitDuration: text("public_transit_duration"),
  estimatedCost: text("estimated_cost"),
  userId: varchar("user_id").references(() => users.id),
});

export const recommendations = pgTable("recommendations", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  type: text("type").notNull(), // 'food', 'service', 'lounge'
  description: text("description").notNull(),
  rating: text("rating"),
  distance: text("distance"),
  status: text("status"), // 'open', 'closed'
  location: text("location"),
  isFavorite: boolean("is_favorite").default(false),
  userId: varchar("user_id").references(() => users.id),
});

export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
});

export const insertFlightSchema = createInsertSchema(flights).omit({
  id: true,
});

export const insertWeatherSchema = createInsertSchema(weatherData).omit({
  id: true,
});

export const insertTrafficSchema = createInsertSchema(trafficData).omit({
  id: true,
});

export const insertRecommendationSchema = createInsertSchema(recommendations).omit({
  id: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type InsertFlight = z.infer<typeof insertFlightSchema>;
export type Flight = typeof flights.$inferSelect;
export type InsertWeather = z.infer<typeof insertWeatherSchema>;
export type Weather = typeof weatherData.$inferSelect;
export type InsertTraffic = z.infer<typeof insertTrafficSchema>;
export type Traffic = typeof trafficData.$inferSelect;
export type InsertRecommendation = z.infer<typeof insertRecommendationSchema>;
export type Recommendation = typeof recommendations.$inferSelect;
