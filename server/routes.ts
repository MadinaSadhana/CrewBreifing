import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";

export async function registerRoutes(app: Express): Promise<Server> {
  // Get current user (for demo purposes, using first user)
  app.get("/api/user", async (req, res) => {
    try {
      const user = await storage.getUserByUsername("sarah.mitchell");
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }
      res.json(user);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  // Get today's flight
  app.get("/api/flight", async (req, res) => {
    try {
      const user = await storage.getUserByUsername("sarah.mitchell");
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }
      
      const flight = await storage.getTodaysFlight(user.id);
      if (!flight) {
        return res.status(404).json({ message: "No flight scheduled for today" });
      }
      
      res.json(flight);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch flight data" });
    }
  });

  // Get weather data
  app.get("/api/weather", async (req, res) => {
    try {
      const user = await storage.getUserByUsername("sarah.mitchell");
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }
      
      const weatherData = await storage.getWeatherData(user.id);
      res.json(weatherData);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch weather data" });
    }
  });

  // Get traffic data
  app.get("/api/traffic", async (req, res) => {
    try {
      const user = await storage.getUserByUsername("sarah.mitchell");
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }
      
      const trafficData = await storage.getTrafficData(user.id);
      if (!trafficData) {
        return res.status(404).json({ message: "No traffic data available" });
      }
      
      res.json(trafficData);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch traffic data" });
    }
  });

  // Get recommendations
  app.get("/api/recommendations", async (req, res) => {
    try {
      const user = await storage.getUserByUsername("sarah.mitchell");
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }
      
      const recommendations = await storage.getRecommendations(user.id);
      res.json(recommendations);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch recommendations" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
