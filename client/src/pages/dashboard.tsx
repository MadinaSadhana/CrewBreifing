import { useQuery } from "@tanstack/react-query";
import { useState, useEffect } from "react";
import { Star } from "lucide-react";
import Header from "@/components/header";
import TabNavigation from "@/components/tab-navigation";
import FlightScheduleCard from "@/components/flight-schedule-card";
import WeatherCard from "@/components/weather-card";
import TrafficCard from "@/components/traffic-card";
import RecommendationCard from "@/components/recommendation-card";
import QuickActions from "@/components/quick-actions";
import BottomActionBar from "@/components/bottom-action-bar";
import { useNotifications } from "@/contexts/NotificationContext";
import type { User, Flight, Weather, Traffic, Recommendation } from "@shared/schema";

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [currentTime, setCurrentTime] = useState(new Date());
  const { addNotification } = useNotifications();

  const { data: user } = useQuery<User>({
    queryKey: ["/api/user"],
  });

  const { data: flight } = useQuery<Flight>({
    queryKey: ["/api/flight"],
  });

  const { data: weatherData } = useQuery<Weather[]>({
    queryKey: ["/api/weather"],
  });

  const { data: trafficData } = useQuery<Traffic>({
    queryKey: ["/api/traffic"],
  });

  const { data: recommendations } = useQuery<Recommendation[]>({
    queryKey: ["/api/recommendations"],
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 60000);

    return () => clearInterval(timer);
  }, []);

  // Add sample notifications on first load
  useEffect(() => {
    const timer = setTimeout(() => {
      addNotification({
        title: "Flight Check-in Available",
        description: "Check-in is now open for AA 1847 to JFK. Check in now to secure your preferred seat.",
        type: 'info',
      });
      
      setTimeout(() => {
        addNotification({
          title: "Weather Update",
          description: "Slight wind change at destination JFK. Updated arrival time remains on schedule.",
          type: 'warning',
        });
      }, 3000);
      
      setTimeout(() => {
        addNotification({
          title: "Pre-flight Briefing",
          description: "Your pre-flight briefing materials are ready for review in the Briefing tab.",
          type: 'info',
        });
      }, 6000);
    }, 2000);

    return () => clearTimeout(timer);
  }, [addNotification]);

  const currentWeather = weatherData?.find(w => !w.isDestination);
  const destinationWeather = weatherData?.find(w => w.isDestination);

  return (
    <div className="max-w-md mx-auto bg-white min-h-screen shadow-xl" data-testid="mobile-app">
      <Header user={user} currentTime={currentTime} />
      <TabNavigation activeTab={activeTab} onTabChange={setActiveTab} />
      
      <main className="pb-20 overflow-y-auto" style={{ height: "calc(100vh - 200px)" }} data-testid="main-content">
        {activeTab === "dashboard" && (
          <>
            {flight && <FlightScheduleCard flight={flight} />}
            
            <div className="px-4 mb-4">
              <div className="grid grid-cols-2 gap-4">
                {currentWeather && <WeatherCard weather={currentWeather} />}
                {trafficData && <TrafficCard traffic={trafficData} isMinimal />}
              </div>
            </div>

            {destinationWeather && (
              <div className="px-4 mb-4">
                <WeatherCard weather={destinationWeather} isDestination />
              </div>
            )}

            {recommendations && recommendations.length > 0 && (
              <div className="px-4 mb-4">
                <h3 className="font-semibold text-gray-900 mb-3" data-testid="recommendations-title">
                  Recommended for You
                </h3>
                <div className="space-y-3">
                  {recommendations
                    .filter(rec => rec.type === "food")
                    .sort((a, b) => (b.isFavorite ? 1 : 0) - (a.isFavorite ? 1 : 0))
                    .slice(0, 3)
                    .map((rec) => (
                      <RecommendationCard key={rec.id} recommendation={rec} />
                    ))}
                </div>
              </div>
            )}

            <QuickActions />
          </>
        )}

        {activeTab === "weather" && destinationWeather && (
          <div className="p-4">
            <h3 className="font-semibold text-gray-900 mb-4">Weather Briefing</h3>
            <div className="space-y-4">
              {currentWeather && (
                <div>
                  <h4 className="text-sm font-medium text-gray-700 mb-2">Departure Weather</h4>
                  <WeatherCard weather={currentWeather} />
                </div>
              )}
              <div>
                <h4 className="text-sm font-medium text-gray-700 mb-2">Arrival Weather</h4>
                <WeatherCard weather={destinationWeather} isDestination />
              </div>
              
              {/* Weather summary for pilots */}
              <div className="bg-blue-50 p-4 rounded-lg">
                <h4 className="font-medium text-blue-900 mb-2">Flight Weather Summary</h4>
                <div className="text-sm text-blue-800 space-y-1">
                  <p>• Departure conditions: {currentWeather?.condition} at {currentWeather?.temperature}</p>
                  <p>• Arrival conditions: {destinationWeather.condition} at {destinationWeather.temperature}</p>
                  {destinationWeather.visibility && (
                    <p>• Destination visibility: {destinationWeather.visibility}</p>
                  )}
                  {destinationWeather.wind && (
                    <p>• Winds at destination: {destinationWeather.wind}</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === "traffic" && trafficData && (
          <div className="p-4">
            <h3 className="font-semibold text-gray-900 mb-4">Transportation Options</h3>
            <div className="space-y-4">
              <TrafficCard traffic={trafficData} />
              
              {/* Transportation tips for pilots */}
              <div className="bg-green-50 p-4 rounded-lg">
                <h4 className="font-medium text-green-900 mb-2">Transportation Tips</h4>
                <div className="text-sm text-green-800 space-y-1">
                  <p>• Allow extra time for security and check-in procedures</p>
                  <p>• Consider traffic patterns during peak hours</p>
                  <p>• Ride-sharing pickup locations may vary by terminal</p>
                  <p>• Airport shuttles available from main terminals</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === "food" && recommendations && (
          <div className="p-4">
            <h3 className="font-semibold text-gray-900 mb-3">Dining Options</h3>
            {/* Favorites Section */}
            {recommendations.filter(rec => rec.type === "food" && rec.isFavorite).length > 0 && (
              <div className="mb-6">
                <h4 className="text-sm font-medium text-yellow-700 mb-3 flex items-center">
                  <Star className="w-4 h-4 fill-current mr-1" />
                  Your Favorites
                </h4>
                <div className="space-y-3">
                  {recommendations
                    .filter(rec => rec.type === "food" && rec.isFavorite)
                    .map((rec) => (
                      <RecommendationCard key={rec.id} recommendation={rec} />
                    ))
                  }
                </div>
              </div>
            )}
            
            {/* All Other Options */}
            <div className="space-y-3">
              <h4 className="text-sm font-medium text-gray-700 mb-3">All Options</h4>
              {recommendations
                .filter(rec => rec.type === "food" && !rec.isFavorite)
                .map((rec) => (
                  <RecommendationCard key={rec.id} recommendation={rec} />
                ))
              }
            </div>
          </div>
        )}

        {activeTab === "airport" && recommendations && (
          <div className="p-4">
            <h3 className="font-semibold text-gray-900 mb-3">Airport Services</h3>
            {/* Favorites Section */}
            {recommendations.filter(rec => (rec.type === "lounge" || rec.type === "service") && rec.isFavorite).length > 0 && (
              <div className="mb-6">
                <h4 className="text-sm font-medium text-yellow-700 mb-3 flex items-center">
                  <Star className="w-4 h-4 fill-current mr-1" />
                  Your Favorites
                </h4>
                <div className="space-y-3">
                  {recommendations
                    .filter(rec => (rec.type === "lounge" || rec.type === "service") && rec.isFavorite)
                    .map((rec) => (
                      <RecommendationCard key={rec.id} recommendation={rec} />
                    ))
                  }
                </div>
              </div>
            )}
            
            {/* All Services */}
            <div className="space-y-3">
              <h4 className="text-sm font-medium text-gray-700 mb-3">All Services</h4>
              {recommendations
                .filter(rec => (rec.type === "lounge" || rec.type === "service") && !rec.isFavorite)
                .map((rec) => (
                  <RecommendationCard key={rec.id} recommendation={rec} />
                ))
              }
            </div>
          </div>
        )}
      </main>

      <BottomActionBar />
    </div>
  );
}
