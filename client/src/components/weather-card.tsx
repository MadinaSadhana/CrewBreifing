import { Sun, CloudSun, Eye, Wind, Droplets, Gauge, Thermometer, Sunset, Sunrise, Cloud } from "lucide-react";
import type { Weather } from "@shared/schema";

interface WeatherCardProps {
  weather: Weather;
  isDestination?: boolean;
}

export default function WeatherCard({ weather, isDestination = false }: WeatherCardProps) {
  const getWeatherIcon = (condition: string) => {
    const cond = condition.toLowerCase();
    if (cond.includes("sunny") || cond.includes("clear")) {
      return <Sun className="text-yellow-500 w-5 h-5" />;
    }
    if (cond.includes("cloud")) {
      return <CloudSun className="text-blue-500 w-5 h-5" />;
    }
    return <CloudSun className="text-gray-500 w-5 h-5" />;
  };

  if (isDestination) {
    return (
      <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-100" data-testid="weather-destination">
        <h3 className="font-semibold text-gray-900 mb-3 flex items-center">
          {getWeatherIcon(weather.condition)}
          <span className="ml-2">Destination Weather</span>
        </h3>
        
        <div className="space-y-4">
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
              <p className="text-2xl font-bold text-gray-900" data-testid="destination-temperature">
                {weather.temperature}
              </p>
              {weather.feelsLike && (
                <p className="text-xs text-gray-500">Feels like {weather.feelsLike}</p>
              )}
            </div>
          </div>
          
          {/* Primary conditions */}
          <div className="grid grid-cols-3 gap-3 text-xs">
            {weather.visibility && (
              <div className="flex items-center" data-testid="destination-visibility">
                <Eye className="w-3 h-3 mr-1 text-blue-500" />
                <span>{weather.visibility}</span>
              </div>
            )}
            {weather.wind && (
              <div className="flex items-center" data-testid="destination-wind">
                <Wind className="w-3 h-3 mr-1 text-green-500" />
                <span>{weather.wind}</span>
              </div>
            )}
            {weather.humidity && (
              <div className="flex items-center" data-testid="destination-humidity">
                <Droplets className="w-3 h-3 mr-1 text-blue-400" />
                <span>{weather.humidity}</span>
              </div>
            )}
          </div>

          {/* Additional conditions */}
          <div className="grid grid-cols-2 gap-3 text-xs">
            {weather.pressure && (
              <div className="flex items-center">
                <Gauge className="w-3 h-3 mr-1 text-purple-500" />
                <span>{weather.pressure}</span>
              </div>
            )}
            {weather.dewPoint && (
              <div className="flex items-center">
                <Thermometer className="w-3 h-3 mr-1 text-red-500" />
                <span>Dew {weather.dewPoint}</span>
              </div>
            )}
            {weather.cloudCover && (
              <div className="flex items-center">
                <Cloud className="w-3 h-3 mr-1 text-gray-500" />
                <span>{weather.cloudCover} clouds</span>
              </div>
            )}
            {weather.uvIndex && (
              <div className="flex items-center">
                <Sun className="w-3 h-3 mr-1 text-yellow-500" />
                <span>UV {weather.uvIndex}</span>
              </div>
            )}
          </div>

          {/* Sun times */}
          {(weather.sunrise || weather.sunset) && (
            <div className="flex justify-between text-xs border-t pt-2">
              {weather.sunrise && (
                <div className="flex items-center">
                  <Sunrise className="w-3 h-3 mr-1 text-orange-500" />
                  <span>{weather.sunrise}</span>
                </div>
              )}
              {weather.sunset && (
                <div className="flex items-center">
                  <Sunset className="w-3 h-3 mr-1 text-orange-600" />
                  <span>{weather.sunset}</span>
                </div>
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
      <div className="flex items-end justify-between mb-3">
        <div>
          <p className="text-2xl font-bold text-gray-900" data-testid="current-temperature">
            {weather.temperature}
          </p>
          {weather.feelsLike && (
            <p className="text-xs text-gray-500">Feels like {weather.feelsLike}</p>
          )}
        </div>
        <div className="text-right text-xs">
          {weather.humidity && (
            <div className="flex items-center mb-1">
              <Droplets className="w-3 h-3 mr-1 text-blue-400" />
              <span>{weather.humidity}</span>
            </div>
          )}
          {weather.wind && (
            <div className="flex items-center">
              <Wind className="w-3 h-3 mr-1 text-green-500" />
              <span>{weather.wind}</span>
            </div>
          )}
        </div>
      </div>
      <p className="text-sm text-gray-600" data-testid="current-condition">
        {weather.condition}
      </p>
      <p className="text-xs text-gray-500 mt-1" data-testid="current-location">
        {weather.location}
      </p>
    </div>
  );
}
