import { 
  type User, 
  type InsertUser, 
  type Flight, 
  type InsertFlight,
  type Weather,
  type InsertWeather,
  type Traffic,
  type InsertTraffic,
  type Recommendation,
  type InsertRecommendation
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  getTodaysFlight(userId: string): Promise<Flight | undefined>;
  createFlight(flight: InsertFlight): Promise<Flight>;
  
  getWeatherData(userId: string): Promise<Weather[]>;
  createWeatherData(weather: InsertWeather): Promise<Weather>;
  
  getTrafficData(userId: string): Promise<Traffic | undefined>;
  createTrafficData(traffic: InsertTraffic): Promise<Traffic>;
  
  getRecommendations(userId: string): Promise<Recommendation[]>;
  createRecommendation(recommendation: InsertRecommendation): Promise<Recommendation>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private flights: Map<string, Flight>;
  private weather: Map<string, Weather>;
  private traffic: Map<string, Traffic>;
  private recommendations: Map<string, Recommendation>;

  constructor() {
    this.users = new Map();
    this.flights = new Map();
    this.weather = new Map();
    this.traffic = new Map();
    this.recommendations = new Map();
    
    // Initialize with sample data
    this.initializeSampleData();
  }

  private async initializeSampleData() {
    // Create sample user
    const sampleUser = await this.createUser({
      username: "sarah.mitchell",
      password: "password123",
      name: "Capt. Sarah Mitchell",
      pilotId: "SM4429",
      picture: "https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=150&h=150&q=80"
    });

    // Create sample flight
    await this.createFlight({
      flightNumber: "AA 1847",
      aircraft: "Boeing 737-800",
      status: "ON TIME",
      duration: "5h 25m",
      departureCode: "LAX",
      departureCity: "Los Angeles",
      departureTime: "10:30 AM",
      departureGate: "A12",
      arrivalCode: "JFK",
      arrivalCity: "New York",
      arrivalTime: "06:55 PM",
      arrivalGate: "B8",
      userId: sampleUser.id,
      flightDate: new Date().toISOString().split('T')[0]
    });

    // Create sample weather data
    await this.createWeatherData({
      location: "Los Angeles, CA",
      temperature: "72°F",
      condition: "Sunny",
      visibility: "10 mi",
      wind: "5 mph W",
      humidity: "45%",
      pressure: "30.15 inHg",
      dewPoint: "52°F",
      uvIndex: "7 (High)",
      cloudCover: "15%",
      sunrise: "6:45 AM",
      sunset: "7:22 PM",
      feelsLike: "74°F",
      isDestination: false,
      userId: sampleUser.id
    });

    await this.createWeatherData({
      location: "New York, NY",
      temperature: "58°F",
      condition: "Partly Cloudy",
      visibility: "10 mi",
      wind: "8 mph NE",
      humidity: "65%",
      pressure: "29.92 inHg",
      dewPoint: "45°F",
      uvIndex: "4 (Moderate)",
      cloudCover: "40%",
      sunrise: "7:15 AM",
      sunset: "6:45 PM",
      feelsLike: "55°F",
      isDestination: true,
      userId: sampleUser.id
    });

    // Create sample traffic data
    await this.createTrafficData({
      destination: "LAX Airport",
      duration: "32 min",
      status: "Light Traffic",
      distance: "18.5 miles",
      route: "I-405 S via Sepulveda Blvd",
      incidents: "No major incidents",
      alternativeRoute: "I-10 W to I-405 S",
      alternativeDuration: "38 min",
      publicTransitOption: "Metro Bus + FlyAway",
      publicTransitDuration: "55 min",
      estimatedCost: "$45-65 (Uber/Lyft)",
      userId: sampleUser.id
    });

    // Create sample recommendations
    await this.createRecommendation({
      name: "Starbucks Coffee",
      type: "food",
      description: "Quick coffee and pastries",
      rating: "4.2",
      distance: "0.3 mi",
      isFavorite: true,
      userId: sampleUser.id
    });

    await this.createRecommendation({
      name: "Wolfgang Puck Express",
      type: "food", 
      description: "Gourmet sandwiches, salads, and California cuisine",
      rating: "4.5",
      distance: "0.2 mi",
      isFavorite: true,
      userId: sampleUser.id
    });

    await this.createRecommendation({
      name: "LAX Burger",
      type: "food",
      description: "Classic American burgers and fries",
      rating: "4.1",
      distance: "0.4 mi",
      isFavorite: false,
      userId: sampleUser.id
    });

    await this.createRecommendation({
      name: "Panda Express",
      type: "food",
      description: "Chinese-American fast food favorites",
      rating: "3.9",
      distance: "0.5 mi",
      isFavorite: false,
      userId: sampleUser.id
    });

    await this.createRecommendation({
      name: "Shake Shack",
      type: "food",
      description: "Modern day roadside burger stand",
      rating: "4.3",
      distance: "0.6 mi",
      isFavorite: false,
      userId: sampleUser.id
    });

    await this.createRecommendation({
      name: "Blue Bottle Coffee",
      type: "food",
      description: "Artisanal coffee and light bites",
      rating: "4.4",
      distance: "0.3 mi",
      isFavorite: true,
      userId: sampleUser.id
    });

    await this.createRecommendation({
      name: "Urth Caffé",
      type: "food",
      description: "Organic coffee, teas, and healthy meals",
      rating: "4.2",
      distance: "0.7 mi",
      isFavorite: false,
      userId: sampleUser.id
    });

    await this.createRecommendation({
      name: "Blaze Pizza",
      type: "food",
      description: "Fast-fire'd custom artisanal pizzas",
      rating: "4.0",
      distance: "0.8 mi",
      isFavorite: false,
      userId: sampleUser.id
    });

    await this.createRecommendation({
      name: "Mendocino Farms",
      type: "food",
      description: "Farm-fresh sandwiches and salads",
      rating: "4.6",
      distance: "0.4 mi",
      isFavorite: true,
      userId: sampleUser.id
    });

    await this.createRecommendation({
      name: "Lemonade",
      type: "food",
      description: "Fresh, seasonal marketplace cuisine",
      rating: "4.3",
      distance: "0.5 mi",
      isFavorite: false,
      userId: sampleUser.id
    });

    await this.createRecommendation({
      name: "American Airlines Admirals Club",
      type: "lounge",
      description: "Terminal 4, Level 2 - Lounge Access",
      status: "Open Now",
      location: "5 min walk from gate",
      isFavorite: false,
      userId: sampleUser.id
    });

    await this.createRecommendation({
      name: "The Private Suite",
      type: "service",
      description: "Luxury private terminal experience with dedicated security and customs",
      rating: "5.0",
      status: "Available",
      location: "Private terminal entrance",
      isFavorite: true,
      userId: sampleUser.id
    });

    await this.createRecommendation({
      name: "Delta Sky Club",
      type: "lounge",
      description: "Terminal 3 - Premium lounge with city views",
      status: "Open Now",
      location: "Terminal 3, Level 2",
      rating: "4.3",
      isFavorite: false,
      userId: sampleUser.id
    });

    await this.createRecommendation({
      name: "XpresSpa",
      type: "service",
      description: "Spa services, massages, and wellness treatments",
      rating: "4.1",
      status: "Open Now",
      location: "Terminal 1 & 4",
      isFavorite: false,
      userId: sampleUser.id
    });

    await this.createRecommendation({
      name: "FlyAway Bus Service",
      type: "service",
      description: "Ground transportation to Union Station and Van Nuys",
      rating: "4.0",
      status: "Running",
      location: "Lower level arrivals",
      isFavorite: false,
      userId: sampleUser.id
    });

    await this.createRecommendation({
      name: "Priority Pass Lounge",
      type: "lounge",
      description: "Multiple locations - Access with Priority Pass membership",
      status: "Open Now",
      location: "Various terminals",
      rating: "4.2",
      isFavorite: true,
      userId: sampleUser.id
    });

    await this.createRecommendation({
      name: "Crew Rest Facility",
      type: "service",
      description: "Dedicated crew rest area with quiet zones and refreshments",
      status: "24/7 Access",
      location: "Terminal 4, Staff Area",
      isFavorite: true,
      userId: sampleUser.id
    });

    await this.createRecommendation({
      name: "LAX WiFi & Charging Stations",
      type: "service",
      description: "Free high-speed WiFi and device charging throughout terminals",
      status: "Available",
      location: "All terminals",
      rating: "4.4",
      isFavorite: false,
      userId: sampleUser.id
    });

    await this.createRecommendation({
      name: "Airport Medical Center",
      type: "service",
      description: "24-hour medical services and pharmacy",
      status: "Open 24/7",
      location: "Terminal 1, Level 1",
      isFavorite: false,
      userId: sampleUser.id
    });
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { 
      ...insertUser, 
      id,
      picture: insertUser.picture || null
    };
    this.users.set(id, user);
    return user;
  }

  async getTodaysFlight(userId: string): Promise<Flight | undefined> {
    const today = new Date().toISOString().split('T')[0];
    return Array.from(this.flights.values()).find(
      (flight) => flight.userId === userId && flight.flightDate === today
    );
  }

  async createFlight(insertFlight: InsertFlight): Promise<Flight> {
    const id = randomUUID();
    const flight: Flight = { 
      ...insertFlight, 
      id,
      userId: insertFlight.userId || null,
    };
    this.flights.set(id, flight);
    return flight;
  }

  async getWeatherData(userId: string): Promise<Weather[]> {
    return Array.from(this.weather.values()).filter(
      (weather) => weather.userId === userId
    );
  }

  async createWeatherData(insertWeather: InsertWeather): Promise<Weather> {
    const id = randomUUID();
    const weather: Weather = { 
      ...insertWeather, 
      id,
      userId: insertWeather.userId || null,
      visibility: insertWeather.visibility || null,
      wind: insertWeather.wind || null,
      humidity: insertWeather.humidity || null,
      pressure: insertWeather.pressure || null,
      dewPoint: insertWeather.dewPoint || null,
      uvIndex: insertWeather.uvIndex || null,
      cloudCover: insertWeather.cloudCover || null,
      sunrise: insertWeather.sunrise || null,
      sunset: insertWeather.sunset || null,
      feelsLike: insertWeather.feelsLike || null,
      isDestination: insertWeather.isDestination || null,
    };
    this.weather.set(id, weather);
    return weather;
  }

  async getTrafficData(userId: string): Promise<Traffic | undefined> {
    return Array.from(this.traffic.values()).find(
      (traffic) => traffic.userId === userId
    );
  }

  async createTrafficData(insertTraffic: InsertTraffic): Promise<Traffic> {
    const id = randomUUID();
    const traffic: Traffic = { 
      ...insertTraffic, 
      id,
      userId: insertTraffic.userId || null,
      distance: insertTraffic.distance || null,
      route: insertTraffic.route || null,
      incidents: insertTraffic.incidents || null,
      alternativeRoute: insertTraffic.alternativeRoute || null,
      alternativeDuration: insertTraffic.alternativeDuration || null,
      publicTransitOption: insertTraffic.publicTransitOption || null,
      publicTransitDuration: insertTraffic.publicTransitDuration || null,
      estimatedCost: insertTraffic.estimatedCost || null,
    };
    this.traffic.set(id, traffic);
    return traffic;
  }

  async getRecommendations(userId: string): Promise<Recommendation[]> {
    return Array.from(this.recommendations.values()).filter(
      (rec) => rec.userId === userId
    );
  }

  async createRecommendation(insertRecommendation: InsertRecommendation): Promise<Recommendation> {
    const id = randomUUID();
    const recommendation: Recommendation = { 
      ...insertRecommendation, 
      id,
      userId: insertRecommendation.userId || null,
      rating: insertRecommendation.rating || null,
      distance: insertRecommendation.distance || null,
      status: insertRecommendation.status || null,
      location: insertRecommendation.location || null,
      isFavorite: insertRecommendation.isFavorite || null,
    };
    this.recommendations.set(id, recommendation);
    return recommendation;
  }
}

export const storage = new MemStorage();
