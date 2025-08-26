import { ArrowLeft, Phone, MessageCircle, Clock, User, AlertCircle, CheckCircle } from "lucide-react";
import { useLocation } from "wouter";
import { useState } from "react";

export default function Dispatch() {
  const [, setLocation] = useLocation();
  const [selectedContact, setSelectedContact] = useState("general");

  const dispatchContacts = [
    {
      id: "general",
      name: "General Dispatch",
      department: "Flight Operations",
      phone: "1-800-DISPATCH",
      extension: "1001",
      available: true,
      avgResponse: "< 2 min",
      description: "General flight operations support and coordination"
    },
    {
      id: "weather",
      name: "Weather Desk",
      department: "Meteorology",
      phone: "1-800-WEATHER",
      extension: "2001",
      available: true,
      avgResponse: "< 1 min",
      description: "Weather updates, forecasts, and routing assistance"
    },
    {
      id: "maintenance",
      name: "Maintenance Control",
      department: "Technical Operations",
      phone: "1-800-MAINT",
      extension: "3001",
      available: true,
      avgResponse: "< 3 min",
      description: "Aircraft maintenance issues and technical support"
    },
    {
      id: "fuel",
      name: "Fuel Coordination",
      department: "Ground Operations",
      phone: "1-800-FUEL",
      extension: "4001",
      available: false,
      avgResponse: "< 5 min",
      description: "Fuel planning, availability, and coordination"
    },
    {
      id: "emergency",
      name: "Emergency Response",
      department: "Safety & Security",
      phone: "911 / 1-800-EMERGENCY",
      extension: "9999",
      available: true,
      avgResponse: "Immediate",
      description: "Emergency situations and safety incidents"
    }
  ];

  const recentMessages = [
    {
      id: "msg001",
      from: "General Dispatch",
      time: "13:45",
      subject: "Gate Change Notification",
      preview: "AA 1847 departure gate changed to A14. Passenger notifications in progress.",
      priority: "medium",
      read: false
    },
    {
      id: "msg002",
      from: "Weather Desk",
      time: "13:30",
      subject: "JFK Weather Update",
      preview: "JFK conditions improving. Visibility now 3SM, expect normal approaches.",
      priority: "low",
      read: true
    },
    {
      id: "msg003",
      from: "Maintenance Control",
      time: "13:15",
      subject: "Aircraft Status",
      preview: "N8412A systems check complete. All systems normal, cleared for departure.",
      priority: "high",
      read: true
    },
    {
      id: "msg004",
      from: "General Dispatch",
      time: "12:45",
      subject: "Route Planning",
      preview: "Filed route LAX-JFK approved. Alternate routing available if needed.",
      priority: "low",
      read: true
    }
  ];

  const quickActions = [
    {
      id: "position-report",
      title: "Position Report",
      description: "Send current position update",
      icon: "📍"
    },
    {
      id: "weather-request",
      title: "Weather Request",
      description: "Request weather update",
      icon: "🌤️"
    },
    {
      id: "fuel-check",
      title: "Fuel Status",
      description: "Report fuel remaining",
      icon: "⛽"
    },
    {
      id: "maintenance-log",
      title: "Maintenance Log",
      description: "Report aircraft issue",
      icon: "🔧"
    }
  ];

  const selectedContactData = dispatchContacts.find(c => c.id === selectedContact);

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high": return "text-red-600 bg-red-100";
      case "medium": return "text-orange-600 bg-orange-100";
      case "low": return "text-green-600 bg-green-100";
      default: return "text-gray-600 bg-gray-100";
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white min-h-screen shadow-xl" data-testid="dispatch-page">
      {/* Header */}
      <header className="bg-primary-700 text-white p-4" data-testid="dispatch-header">
        <div className="flex items-center mb-4">
          <button 
            onClick={() => setLocation("/")} 
            className="p-2 hover:bg-primary-600 rounded-lg transition-colors mr-3"
            data-testid="button-back"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-xl font-bold">Contact Dispatch</h1>
            <p className="text-primary-100 text-sm">24/7 Flight Operations Support</p>
          </div>
        </div>
        
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <div className="text-lg font-bold text-green-300">{dispatchContacts.filter(c => c.available).length}</div>
            <div className="text-xs text-primary-100">Available</div>
          </div>
          <div>
            <div className="text-lg font-bold">{recentMessages.filter(m => !m.read).length}</div>
            <div className="text-xs text-primary-100">New Messages</div>
          </div>
          <div>
            <div className="text-lg font-bold">AA 1847</div>
            <div className="text-xs text-primary-100">Flight Number</div>
          </div>
        </div>
      </header>

      {/* Contact Selection */}
      <div className="bg-gray-50 p-4" data-testid="contact-selection">
        <h3 className="font-semibold text-gray-900 mb-3">Select Department</h3>
        <div className="grid grid-cols-1 gap-2">
          {dispatchContacts.map((contact) => (
            <button
              key={contact.id}
              onClick={() => setSelectedContact(contact.id)}
              className={`text-left p-3 rounded-lg border transition-colors ${
                selectedContact === contact.id
                  ? "border-primary-500 bg-primary-50"
                  : "border-gray-200 bg-white hover:bg-gray-50"
              }`}
              data-testid={`contact-${contact.id}`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-medium text-gray-900">{contact.name}</div>
                  <div className="text-sm text-gray-600">{contact.department}</div>
                </div>
                <div className="flex items-center space-x-2">
                  {contact.available ? (
                    <CheckCircle className="text-green-500 w-4 h-4" />
                  ) : (
                    <AlertCircle className="text-red-500 w-4 h-4" />
                  )}
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    contact.available ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
                  }`}>
                    {contact.available ? "Available" : "Busy"}
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Selected Contact Details */}
      {selectedContactData && (
        <div className="p-4 bg-white border-b border-gray-200" data-testid="selected-contact">
          <h3 className="font-semibold text-gray-900 mb-2">{selectedContactData.name}</h3>
          <p className="text-sm text-gray-600 mb-3">{selectedContactData.description}</p>
          
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div className="text-sm">
              <span className="text-gray-500">Phone:</span>
              <div className="font-medium">{selectedContactData.phone}</div>
              <div className="text-xs text-gray-500">Ext: {selectedContactData.extension}</div>
            </div>
            <div className="text-sm">
              <span className="text-gray-500">Response Time:</span>
              <div className="font-medium">{selectedContactData.avgResponse}</div>
            </div>
          </div>
          
          <div className="flex space-x-3">
            <a
              href={`tel:${selectedContactData.phone.replace(/[^0-9]/g, '')}`}
              className="flex-1 bg-green-600 text-white py-2 px-4 rounded-lg font-medium text-center hover:bg-green-700 transition-colors flex items-center justify-center"
              data-testid="button-call-dispatch"
            >
              <Phone className="w-4 h-4 mr-2" />
              Call Now
            </a>
            <button 
              className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg font-medium text-center hover:bg-blue-700 transition-colors flex items-center justify-center"
              data-testid="button-message-dispatch"
            >
              <MessageCircle className="w-4 h-4 mr-2" />
              Message
            </button>
          </div>
        </div>
      )}

      {/* Quick Actions */}
      <div className="p-4" data-testid="quick-actions">
        <h3 className="font-semibold text-gray-900 mb-3">Quick Actions</h3>
        <div className="grid grid-cols-2 gap-3">
          {quickActions.map((action) => (
            <button
              key={action.id}
              className="bg-white border border-gray-200 rounded-lg p-3 text-left hover:bg-gray-50 transition-colors"
              data-testid={`action-${action.id}`}
            >
              <div className="text-lg mb-1">{action.icon}</div>
              <div className="text-sm font-medium text-gray-900">{action.title}</div>
              <div className="text-xs text-gray-600">{action.description}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Recent Messages */}
      <div className="p-4" data-testid="recent-messages">
        <h3 className="font-semibold text-gray-900 mb-3">Recent Messages</h3>
        <div className="space-y-3">
          {recentMessages.map((message) => (
            <div 
              key={message.id} 
              className={`bg-white border rounded-lg p-3 ${!message.read ? 'border-blue-300 bg-blue-50' : 'border-gray-200'}`}
              data-testid={`message-${message.id}`}
            >
              <div className="flex items-center justify-between mb-1">
                <div className="flex items-center space-x-2">
                  <User className="w-4 h-4 text-gray-500" />
                  <span className="text-sm font-medium text-gray-900">{message.from}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className={`text-xs px-2 py-1 rounded-full font-medium ${getPriorityColor(message.priority)}`}>
                    {message.priority}
                  </span>
                  <span className="text-xs text-gray-500 flex items-center">
                    <Clock className="w-3 h-3 mr-1" />
                    {message.time}
                  </span>
                </div>
              </div>
              <h4 className="text-sm font-medium text-gray-900 mb-1">{message.subject}</h4>
              <p className="text-xs text-gray-600">{message.preview}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Emergency Notice */}
      <div className="p-4">
        <div className="bg-red-50 border border-red-200 rounded-lg p-4" data-testid="emergency-notice">
          <div className="flex items-start space-x-3">
            <AlertCircle className="text-red-600 w-5 h-5 mt-0.5" />
            <div>
              <h4 className="font-medium text-red-900 mb-1">Emergency Procedures</h4>
              <p className="text-sm text-red-800">
                For immediate emergencies, contact ATC first, then Emergency Response dispatch.
                Always follow standard emergency checklist procedures.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}