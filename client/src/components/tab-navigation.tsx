import { Home, CloudSun, Car, Utensils, Map } from "lucide-react";

interface TabNavigationProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export default function TabNavigation({ activeTab, onTabChange }: TabNavigationProps) {
  const tabs = [
    { id: "dashboard", label: "Dashboard", icon: Home },
    { id: "weather", label: "Weather", icon: CloudSun },
    { id: "traffic", label: "Traffic", icon: Car },
    { id: "food", label: "Dining", icon: Utensils },
    { id: "airport", label: "Airport", icon: Map },
  ];

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-10" data-testid="tab-navigation">
      <div className="flex">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          
          return (
            <button
              key={tab.id}
              className={`flex-1 py-3 px-4 text-center font-medium transition-colors ${
                isActive
                  ? "border-b-2 border-primary-600 text-primary-600"
                  : "text-gray-500 hover:text-gray-700"
              }`}
              onClick={() => onTabChange(tab.id)}
              data-testid={`tab-${tab.id}`}
            >
              <Icon className="block mb-1 mx-auto w-4 h-4" />
              <span className="text-xs">{tab.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
