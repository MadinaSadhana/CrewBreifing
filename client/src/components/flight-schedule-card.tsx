import { Plane } from "lucide-react";
import type { Flight } from "@shared/schema";

interface FlightScheduleCardProps {
  flight: Flight;
}

export default function FlightScheduleCard({ flight }: FlightScheduleCardProps) {
  return (
    <div className="p-4" data-testid="flight-schedule">
      <div className="bg-gradient-to-r from-primary-600 to-primary-700 rounded-xl p-4 text-white mb-4">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-semibold">Today's Flight</h2>
          <span 
            className={`px-2 py-1 rounded-full text-xs font-medium ${
              flight.status === "ON TIME" ? "bg-green-500" : "bg-yellow-500"
            }`}
            data-testid="flight-status"
          >
            {flight.status}
          </span>
        </div>
        
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="text-center">
              <p className="text-2xl font-bold" data-testid="departure-code">
                {flight.departureCode}
              </p>
              <p className="text-primary-100 text-sm" data-testid="departure-time">
                {flight.departureTime}
              </p>
              <p className="text-primary-100 text-xs" data-testid="departure-city">
                {flight.departureCity}
              </p>
            </div>
            
            <div className="flex-1 mx-4">
              <div className="flex items-center justify-center">
                <div className="w-4 h-4 bg-white rounded-full"></div>
                <div className="flex-1 h-0.5 bg-primary-300 mx-2"></div>
                <Plane className="text-white w-4 h-4" />
                <div className="flex-1 h-0.5 bg-primary-300 mx-2"></div>
                <div className="w-4 h-4 bg-white rounded-full"></div>
              </div>
              <p className="text-center text-primary-100 text-xs mt-1" data-testid="flight-duration">
                {flight.duration}
              </p>
            </div>
            
            <div className="text-center">
              <p className="text-2xl font-bold" data-testid="arrival-code">
                {flight.arrivalCode}
              </p>
              <p className="text-primary-100 text-sm" data-testid="arrival-time">
                {flight.arrivalTime}
              </p>
              <p className="text-primary-100 text-xs" data-testid="arrival-city">
                {flight.arrivalCity}
              </p>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4 pt-2 border-t border-primary-500">
            <div>
              <p className="text-primary-100 text-xs">Flight Number</p>
              <p className="font-semibold" data-testid="flight-number">
                {flight.flightNumber}
              </p>
            </div>
            <div>
              <p className="text-primary-100 text-xs">Aircraft</p>
              <p className="font-semibold" data-testid="flight-aircraft">
                {flight.aircraft}
              </p>
            </div>
            <div>
              <p className="text-primary-100 text-xs">Departure Gate</p>
              <p className="font-semibold" data-testid="departure-gate">
                {flight.departureGate}
              </p>
            </div>
            <div>
              <p className="text-primary-100 text-xs">Arrival Gate</p>
              <p className="font-semibold" data-testid="arrival-gate">
                {flight.arrivalGate}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
