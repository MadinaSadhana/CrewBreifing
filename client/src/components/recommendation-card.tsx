import { Coffee, Armchair, Star, ChevronRight, ShoppingCart, CheckCircle, X } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { useOrder } from "@/contexts/OrderContext";
import { useNotifications } from "@/contexts/NotificationContext";
import type { Recommendation } from "@shared/schema";

interface RecommendationCardProps {
  recommendation: Recommendation;
}

export default function RecommendationCard({ recommendation }: RecommendationCardProps) {
  const [isOrdering, setIsOrdering] = useState(false);
  const [isCancelling, setIsCancelling] = useState(false);
  const { addOrder, removeOrder, isOrdered: checkIsOrdered } = useOrder();
  const { toast } = useToast();
  const { addNotification } = useNotifications();
  
  const isOrdered = checkIsOrdered(recommendation.id);
  const getIcon = (type: string) => {
    switch (type) {
      case "food":
        return <Coffee className="text-orange-600 w-6 h-6" />;
      case "lounge":
        return <Armchair className="text-blue-600 w-6 h-6" />;
      default:
        return <Coffee className="text-gray-600 w-6 h-6" />;
    }
  };

  const getIconBgColor = (type: string) => {
    switch (type) {
      case "food":
        return "bg-orange-100";
      case "lounge":
        return "bg-blue-100";
      default:
        return "bg-gray-100";
    }
  };

  const handleOrder = async () => {
    if (recommendation.type !== "food" || isOrdered) return;
    
    setIsOrdering(true);
    
    // Simulate order processing
    setTimeout(() => {
      setIsOrdering(false);
      addOrder(recommendation.id);
      
      const notificationTitle = "Order Placed Successfully!";
      const notificationDescription = `Your order from ${recommendation.name} has been confirmed. Estimated pickup time: 15-20 minutes.`;
      
      toast({
        title: notificationTitle + " 🎉",
        description: notificationDescription,
        duration: 5000,
      });
      
      addNotification({
        title: notificationTitle,
        description: notificationDescription,
        type: 'success',
      });
    }, 1500);
  };

  const handleCancelOrder = async () => {
    if (recommendation.type !== "food" || !isOrdered) return;
    
    setIsCancelling(true);
    
    // Simulate cancellation processing
    setTimeout(() => {
      setIsCancelling(false);
      removeOrder(recommendation.id);
      
      const notificationTitle = "Order Cancelled";
      const notificationDescription = `Your order from ${recommendation.name} has been cancelled successfully.`;
      
      toast({
        title: notificationTitle,
        description: notificationDescription,
        duration: 3000,
      });
      
      addNotification({
        title: notificationTitle,
        description: notificationDescription,
        type: 'info',
      });
    }, 1000);
  };

  return (
    <div className={`bg-white rounded-lg p-4 shadow-sm border ${recommendation.isFavorite ? 'border-yellow-300 bg-yellow-50' : 'border-gray-100'}`} data-testid={`recommendation-${recommendation.id}`}>
      <div className="flex items-start space-x-3">
        <div className={`w-12 h-12 ${getIconBgColor(recommendation.type)} rounded-lg flex items-center justify-center`}>
          {getIcon(recommendation.type)}
        </div>
        <div className="flex-1">
          <div className="flex items-center">
            <h4 className="font-medium text-gray-900" data-testid="recommendation-name">
              {recommendation.name}
            </h4>
            {recommendation.isFavorite && (
              <Star className="w-4 h-4 text-yellow-500 fill-current ml-2" data-testid="favorite-star" />
            )}
          </div>
          <p className="text-sm text-gray-600" data-testid="recommendation-description">
            {recommendation.description}
          </p>
          <div className="flex items-center mt-1">
            {recommendation.rating && (
              <>
                <div className="flex text-yellow-400">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      className={`w-3 h-3 ${
                        i < Math.floor(parseFloat(recommendation.rating || "0")) 
                          ? "fill-current" 
                          : ""
                      }`} 
                    />
                  ))}
                </div>
                <span className="text-xs text-gray-500 ml-1" data-testid="recommendation-rating">
                  {recommendation.rating}
                </span>
              </>
            )}
            {recommendation.status && (
              <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full" data-testid="recommendation-status">
                {recommendation.status}
              </span>
            )}
            {recommendation.distance && (
              <>
                <span className="text-xs text-gray-400 mx-1">•</span>
                <span className="text-xs text-gray-500" data-testid="recommendation-distance">
                  {recommendation.distance}
                </span>
              </>
            )}
            {recommendation.location && (
              <>
                <span className="text-xs text-gray-400 mx-1">•</span>
                <span className="text-xs text-gray-500" data-testid="recommendation-location">
                  {recommendation.location}
                </span>
              </>
            )}
          </div>
        </div>
        <div className="flex flex-col space-y-2">
          {recommendation.type === "food" ? (
            <div className="flex flex-col space-y-2">
              <button 
                onClick={handleOrder}
                disabled={isOrdering || isOrdered}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isOrdered
                    ? "bg-green-100 text-green-800 cursor-default"
                    : isOrdering 
                      ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                      : "bg-primary-600 text-white hover:bg-primary-700"
                }`}
                data-testid="button-order-food"
              >
                <div className="flex items-center justify-center">
                  {isOrdered ? (
                    <>
                      <CheckCircle className="w-3 h-3 mr-1" />
                      Ordered
                    </>
                  ) : isOrdering ? (
                    <>
                      <div className="animate-spin rounded-full h-3 w-3 border-b-2 border-gray-400 mr-2"></div>
                      Ordering...
                    </>
                  ) : (
                    <>
                      <ShoppingCart className="w-3 h-3 mr-1" />
                      Order Now
                    </>
                  )}
                </div>
              </button>
              
              {isOrdered && (
                <button 
                  onClick={handleCancelOrder}
                  disabled={isCancelling}
                  className={`px-3 py-1 rounded-lg text-xs font-medium transition-colors ${
                    isCancelling 
                      ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                      : "bg-red-100 text-red-700 hover:bg-red-200"
                  }`}
                  data-testid="button-cancel-order"
                >
                  <div className="flex items-center justify-center">
                    {isCancelling ? (
                      <>
                        <div className="animate-spin rounded-full h-2 w-2 border-b-2 border-gray-400 mr-1"></div>
                        Cancelling...
                      </>
                    ) : (
                      <>
                        <X className="w-2 h-2 mr-1" />
                        Cancel Order
                      </>
                    )}
                  </div>
                </button>
              )}
            </div>
          ) : (
            <button className="text-primary-600 text-sm font-medium" data-testid="button-view-details">
              <ChevronRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
