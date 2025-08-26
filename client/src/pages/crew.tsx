import { ArrowLeft, User, Phone, Mail, Clock, MapPin, Star } from "lucide-react";
import { useLocation } from "wouter";

export default function Crew() {
  const [, setLocation] = useLocation();

  const crewMembers = [
    {
      id: "captain",
      name: "Capt. Sarah Mitchell",
      role: "Captain",
      pilotId: "SM4429",
      experience: "15,000+ hours",
      rating: "ATP, B737 Type Rating",
      contact: "+1 (555) 123-4567",
      email: "s.mitchell@airline.com",
      status: "On Duty",
      location: "LAX Terminal",
      avatar: "SM"
    },
    {
      id: "first-officer",
      name: "F/O James Rodriguez",
      role: "First Officer",
      pilotId: "JR2156",
      experience: "8,500+ hours",
      rating: "ATP, B737 Type Rating",
      contact: "+1 (555) 987-6543",
      email: "j.rodriguez@airline.com",
      status: "On Duty",
      location: "LAX Terminal",
      avatar: "JR"
    },
    {
      id: "senior-fa",
      name: "Lisa Chen",
      role: "Senior Flight Attendant",
      employeeId: "LC8901",
      experience: "12 years",
      contact: "+1 (555) 456-7890",
      email: "l.chen@airline.com",
      status: "On Duty",
      location: "Gate A12",
      avatar: "LC"
    },
    {
      id: "fa1",
      name: "Michael Thompson",
      role: "Flight Attendant",
      employeeId: "MT3345",
      experience: "5 years",
      contact: "+1 (555) 234-5678",
      email: "m.thompson@airline.com",
      status: "On Duty",
      location: "Gate A12",
      avatar: "MT"
    },
    {
      id: "fa2",
      name: "Anna Williams",
      role: "Flight Attendant",
      employeeId: "AW7789",
      experience: "3 years",
      contact: "+1 (555) 345-6789",
      email: "a.williams@airline.com",
      status: "On Duty",
      location: "Gate A12",
      avatar: "AW"
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "on duty": return "bg-green-100 text-green-800";
      case "off duty": return "bg-gray-100 text-gray-800";
      case "break": return "bg-yellow-100 text-yellow-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getRoleColor = (role: string) => {
    if (role.includes("Captain")) return "text-blue-600 bg-blue-100";
    if (role.includes("First Officer")) return "text-purple-600 bg-purple-100";
    if (role.includes("Senior")) return "text-orange-600 bg-orange-100";
    return "text-gray-600 bg-gray-100";
  };

  return (
    <div className="max-w-md mx-auto bg-white min-h-screen shadow-xl" data-testid="crew-page">
      {/* Header */}
      <header className="bg-primary-700 text-white p-4" data-testid="crew-header">
        <div className="flex items-center mb-4">
          <button 
            onClick={() => setLocation("/")} 
            className="p-2 hover:bg-primary-600 rounded-lg transition-colors mr-3"
            data-testid="button-back"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-xl font-bold">Crew Information</h1>
            <p className="text-primary-100 text-sm">AA 1847 • Flight Crew</p>
          </div>
        </div>
        
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <div className="text-lg font-bold">5</div>
            <div className="text-xs text-primary-100">Total Crew</div>
          </div>
          <div>
            <div className="text-lg font-bold">2</div>
            <div className="text-xs text-primary-100">Flight Deck</div>
          </div>
          <div>
            <div className="text-lg font-bold">3</div>
            <div className="text-xs text-primary-100">Cabin Crew</div>
          </div>
        </div>
      </header>

      {/* Crew Content */}
      <main className="p-4 pb-6" data-testid="crew-content">
        <div className="space-y-4">
          {crewMembers.map((member) => (
            <div key={member.id} className="bg-white rounded-lg border border-gray-200 p-4" data-testid={`crew-member-${member.id}`}>
              <div className="flex items-start space-x-4">
                {/* Avatar */}
                <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
                  <span className="text-primary-700 font-semibold text-sm">{member.avatar}</span>
                </div>
                
                {/* Member Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="font-semibold text-gray-900 truncate" data-testid={`member-name-${member.id}`}>
                      {member.name}
                    </h3>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(member.status)}`}>
                      {member.status}
                    </span>
                  </div>
                  
                  <div className="flex items-center space-x-2 mb-2">
                    <span className={`px-2 py-1 rounded text-xs font-medium ${getRoleColor(member.role)}`}>
                      {member.role}
                    </span>
                    {(member.pilotId || member.employeeId) && (
                      <span className="text-xs text-gray-500">
                        ID: {member.pilotId || member.employeeId}
                      </span>
                    )}
                  </div>
                  
                  <div className="space-y-1 text-sm text-gray-600">
                    <div className="flex items-center">
                      <Star className="w-4 h-4 mr-2 text-yellow-500" />
                      <span>{member.experience}</span>
                    </div>
                    
                    {member.rating && (
                      <div className="flex items-center">
                        <span className="w-4 h-4 mr-2 flex items-center justify-center">
                          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        </span>
                        <span className="text-xs">{member.rating}</span>
                      </div>
                    )}
                    
                    <div className="flex items-center">
                      <MapPin className="w-4 h-4 mr-2 text-gray-400" />
                      <span>{member.location}</span>
                    </div>
                  </div>
                  
                  {/* Contact Options */}
                  <div className="flex space-x-2 mt-3">
                    <a 
                      href={`tel:${member.contact}`}
                      className="flex items-center px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium hover:bg-green-200 transition-colors"
                      data-testid={`button-call-${member.id}`}
                    >
                      <Phone className="w-3 h-3 mr-1" />
                      Call
                    </a>
                    <a 
                      href={`mailto:${member.email}`}
                      className="flex items-center px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium hover:bg-blue-200 transition-colors"
                      data-testid={`button-email-${member.id}`}
                    >
                      <Mail className="w-3 h-3 mr-1" />
                      Email
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Crew Briefing Schedule */}
        <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4" data-testid="briefing-schedule">
          <h3 className="font-semibold text-blue-900 mb-3 flex items-center">
            <Clock className="w-5 h-5 mr-2" />
            Today's Schedule
          </h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between items-center">
              <span className="text-blue-800">Crew Briefing</span>
              <span className="font-medium text-blue-900">09:30 AM</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-blue-800">Pre-flight Check</span>
              <span className="font-medium text-blue-900">10:00 AM</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-blue-800">Boarding</span>
              <span className="font-medium text-blue-900">10:00 AM</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-blue-800">Departure</span>
              <span className="font-medium text-blue-900">10:30 AM</span>
            </div>
          </div>
        </div>

        {/* Emergency Contacts */}
        <div className="mt-4 bg-red-50 border border-red-200 rounded-lg p-4" data-testid="emergency-contacts">
          <h3 className="font-semibold text-red-900 mb-3">Emergency Contacts</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between items-center">
              <span className="text-red-800">Dispatch</span>
              <a href="tel:+1-800-DISPATCH" className="font-medium text-red-900 underline">
                1-800-DISPATCH
              </a>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-red-800">Maintenance</span>
              <a href="tel:+1-800-MAINT" className="font-medium text-red-900 underline">
                1-800-MAINT
              </a>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-red-800">Operations Center</span>
              <a href="tel:+1-800-OPS" className="font-medium text-red-900 underline">
                1-800-OPS
              </a>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}