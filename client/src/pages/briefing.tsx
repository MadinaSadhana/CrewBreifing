import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { ArrowLeft, CheckCircle, AlertTriangle, Clock, Plane, Users, Settings, Phone } from "lucide-react";
import { useLocation } from "wouter";
import type { User, Flight, Weather, Traffic } from "@shared/schema";

export default function Briefing() {
  const [, setLocation] = useLocation();
  const [completedSections, setCompletedSections] = useState<string[]>([]);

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

  const currentWeather = weatherData?.find(w => !w.isDestination);
  const destinationWeather = weatherData?.find(w => w.isDestination);

  const toggleSection = (sectionId: string) => {
    setCompletedSections(prev => 
      prev.includes(sectionId) 
        ? prev.filter(id => id !== sectionId)
        : [...prev, sectionId]
    );
  };

  const briefingSections = [
    {
      id: "flight-details",
      title: "Flight Details & Route",
      icon: Plane,
      color: "text-blue-600",
      bgColor: "bg-blue-100",
      content: flight ? [
        `Flight: ${flight.flightNumber} (${flight.aircraft})`,
        `Route: ${flight.departureCode} → ${flight.arrivalCode}`,
        `Departure: ${flight.departureTime} from Gate ${flight.departureGate}`,
        `Arrival: ${flight.arrivalTime} at Gate ${flight.arrivalGate}`,
        `Flight Time: ${flight.duration}`,
        `Status: ${flight.status}`
      ] : ["Flight information loading..."]
    },
    {
      id: "weather-navigation",
      title: "Weather & Navigation",
      icon: AlertTriangle,
      color: "text-orange-600",
      bgColor: "bg-orange-100",
      content: [
        currentWeather ? `Current Conditions: ${currentWeather.temperature}, ${currentWeather.condition}` : "Current weather loading...",
        destinationWeather ? `Destination: ${destinationWeather.temperature}, ${destinationWeather.condition}` : "Destination weather loading...",
        destinationWeather?.visibility ? `Visibility: ${destinationWeather.visibility}` : "Visibility: Good",
        destinationWeather?.wind ? `Wind: ${destinationWeather.wind}` : "Wind: Light",
        "No adverse conditions reported",
        "Standard navigation procedures apply",
        "FMS programmed for optimal route"
      ]
    },
    {
      id: "aircraft-systems",
      title: "Aircraft Information",
      icon: Settings,
      color: "text-green-600",
      bgColor: "bg-green-100",
      content: [
        `Aircraft: ${flight?.aircraft || "Boeing 737-800"}`,
        "Aircraft Status: All systems operational",
        "Maintenance: No outstanding items",
        "Fuel: Sufficient for route plus reserves",
        "Autopilot: Engage after takeoff, disconnect at 500ft AGL on approach",
        "Auto-throttle: Active throughout flight",
        "Weather radar: Operational"
      ]
    },
    {
      id: "crew-safety",
      title: "Crew & Safety",
      icon: Users,
      color: "text-purple-600",
      bgColor: "bg-purple-100",
      content: [
        "Crew fitness: All crew members fit for duty",
        "Crew briefing: Communication protocols reviewed",
        "Takeoff hazards: Standard procedures, good weather",
        "Approach hazards: Standard approach, monitor weather",
        "Emergency procedures: Standard operating procedures apply",
        "Cabin crew coordination: Pre-flight briefing completed",
        trafficData ? `Ground travel: ${trafficData.duration} to airport (${trafficData.status})` : "Ground travel: Plan adequate time"
      ]
    }
  ];

  const isSectionCompleted = (sectionId: string) => completedSections.includes(sectionId);
  const allSectionsCompleted = briefingSections.every(section => isSectionCompleted(section.id));

  return (
    <div className="max-w-md mx-auto bg-white min-h-screen shadow-xl" data-testid="briefing-page">
      {/* Header */}
      <header className="bg-primary-700 text-white p-4" data-testid="briefing-header">
        <div className="flex items-center mb-4">
          <button 
            onClick={() => setLocation("/")} 
            className="p-2 hover:bg-primary-600 rounded-lg transition-colors mr-3"
            data-testid="button-back"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-xl font-bold">Today's Briefing</h1>
            <p className="text-primary-100 text-sm" data-testid="briefing-subtitle">
              {user?.name || "Loading..."} • {flight?.flightNumber || "Flight Loading"}
            </p>
          </div>
        </div>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center text-primary-100">
            <Clock className="w-4 h-4 mr-2" />
            <span className="text-sm">
              {completedSections.length} of {briefingSections.length} sections completed
            </span>
          </div>
          {allSectionsCompleted && (
            <div className="flex items-center text-green-300">
              <CheckCircle className="w-5 h-5 mr-1" />
              <span className="text-sm font-medium">Complete</span>
            </div>
          )}
        </div>
      </header>

      {/* Briefing Content */}
      <main className="p-4 pb-24" data-testid="briefing-content">
        <div className="space-y-4">
          {briefingSections.map((section) => {
            const Icon = section.icon;
            const isCompleted = isSectionCompleted(section.id);
            
            return (
              <div 
                key={section.id} 
                className={`bg-white rounded-lg border-2 transition-all ${
                  isCompleted ? 'border-green-500 bg-green-50' : 'border-gray-200'
                }`}
                data-testid={`briefing-section-${section.id}`}
              >
                <div 
                  className="p-4 cursor-pointer"
                  onClick={() => toggleSection(section.id)}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className={`w-10 h-10 ${section.bgColor} rounded-lg flex items-center justify-center`}>
                        <Icon className={`${section.color} w-5 h-5`} />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900" data-testid={`section-title-${section.id}`}>
                          {section.title}
                        </h3>
                        <p className="text-sm text-gray-600">
                          {section.content.length} items to review
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      {isCompleted ? (
                        <CheckCircle className="text-green-500 w-6 h-6" data-testid={`check-${section.id}`} />
                      ) : (
                        <div className="w-6 h-6 border-2 border-gray-300 rounded-full" data-testid={`unchecked-${section.id}`} />
                      )}
                    </div>
                  </div>
                  
                  <div className="mt-4 space-y-2">
                    {section.content.map((item, index) => (
                      <div 
                        key={index} 
                        className="flex items-start space-x-2 text-sm"
                        data-testid={`briefing-item-${section.id}-${index}`}
                      >
                        <div className="w-1.5 h-1.5 bg-gray-400 rounded-full mt-2 flex-shrink-0"></div>
                        <span className={isCompleted ? 'text-gray-700' : 'text-gray-600'}>
                          {item}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Emergency Contact */}
        <div className="mt-6 bg-red-50 border border-red-200 rounded-lg p-4" data-testid="emergency-contact">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
              <Phone className="text-red-600 w-5 h-5" />
            </div>
            <div>
              <h3 className="font-semibold text-red-900">Emergency Contact</h3>
              <p className="text-sm text-red-700">Dispatch: 24/7 Support Available</p>
              <p className="text-sm text-red-600 font-medium">1-800-DISPATCH</p>
            </div>
          </div>
        </div>
      </main>

      {/* Bottom Action */}
      <div className="fixed bottom-0 left-1/2 transform -translate-x-1/2 w-full max-w-md bg-white border-t border-gray-200 p-4" data-testid="briefing-bottom-bar">
        {allSectionsCompleted ? (
          <button 
            onClick={() => setLocation("/")}
            className="w-full bg-green-600 text-white py-3 px-4 rounded-lg font-semibold hover:bg-green-700 transition-colors flex items-center justify-center"
            data-testid="button-complete-briefing"
          >
            <CheckCircle className="mr-2 w-4 h-4" />
            Briefing Complete - Return to Dashboard
          </button>
        ) : (
          <div className="text-center">
            <p className="text-sm text-gray-600 mb-3">
              Review all sections above and mark them complete
            </p>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-primary-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${(completedSections.length / briefingSections.length) * 100}%` }}
                data-testid="progress-bar"
              ></div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}