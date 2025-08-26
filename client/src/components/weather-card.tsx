import { Sun, CloudSun, Eye, Wind, Droplets } from "lucide-react";
import type { Weather } from "@shared/schema";

interface WeatherCardProps {
  weather: Weather;
  isDestination?: boolean;
}

export default function WeatherCard({ weather, isDestination = false }: WeatherCardProps) {
  const getWeatherIcon = (condition: string) => {
    if (condition.toLowerCase().includes("sunny")) {
      return <Sun className="text-yellow-500 w-5 h-5" />;
    }
    return <CloudSun className="text-blue-500 w-5 h-5" />;
  };

  if (isDestination) {
    return (
      <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-100" data-testid="weather-destination">
        <h3 className="font-semibold text-gray-900 mb-3 flex items-center">
          {getWeatherIcon(weather.condition)}
          <span className="ml-2">Destination Weather</span>
        </h3>
        
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-gray-900" data-testid="destination-location">
                {weather.location}
              </p>
              <p className="text-sm text-gray-600" data-testid="destination-condition">
                {weather.condition}
              </p>
            </div>
            <div className="text-right">
              <p className="text-xl font-bold text-gray-900" data-testid="destination-temperature">
                {weather.temperature}
              </p>
            </div>
          </div>
          
          {(weather.visibility || weather.wind || weather.humidity) && (
            <div className="flex items-center justify-between text-sm text-gray-600">
              {weather.visibility && (
                <span className="flex items-center" data-testid="destination-visibility">
                  <Eye className="w-4 h-4 mr-1" />
                  <span>{weather.visibility}</span>
                </span>
              )}
              {weather.wind && (
                <span className="flex items-center" data-testid="destination-wind">
                  <Wind className="w-4 h-4 mr-1" />
                  <span>{weather.wind}</span>
                </span>
              )}
              {weather.humidity && (
                <span className="flex items-center" data-testid="destination-humidity">
                  <Droplets className="w-4 h-4 mr-1" />
                  <span>{weather.humidity}</span>
                </span>
              )}
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-100" data-testid="weather-current">
      <div className="flex items-center justify-between mb-2">
        <h3 className="font-medium text-gray-900">Current Weather</h3>
        {getWeatherIcon(weather.condition)}
      </div>
      <p className="text-2xl font-bold text-gray-900" data-testid="current-temperature">
        {weather.temperature}
      </p>
      <p className="text-sm text-gray-600" data-testid="current-condition">
        {weather.condition}
      </p>
      <p className="text-xs text-gray-500 mt-1" data-testid="current-location">
        {weather.location}
      </p>
    </div>
  );
}
