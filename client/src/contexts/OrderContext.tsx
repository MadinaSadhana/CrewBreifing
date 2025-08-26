import { createContext, useContext, useState, ReactNode } from 'react';

interface OrderContextType {
  orderedItems: Set<string>;
  addOrder: (itemId: string) => void;
  removeOrder: (itemId: string) => void;
  isOrdered: (itemId: string) => boolean;
}

const OrderContext = createContext<OrderContextType | undefined>(undefined);

export function OrderProvider({ children }: { children: ReactNode }) {
  const [orderedItems, setOrderedItems] = useState<Set<string>>(new Set());

  const addOrder = (itemId: string) => {
    setOrderedItems(prev => new Set([...Array.from(prev), itemId]));
  };

  const removeOrder = (itemId: string) => {
    setOrderedItems(prev => {
      const newSet = new Set(Array.from(prev));
      newSet.delete(itemId);
      return newSet;
    });
  };

  const isOrdered = (itemId: string) => {
    return orderedItems.has(itemId);
  };

  return (
    <OrderContext.Provider value={{ orderedItems, addOrder, removeOrder, isOrdered }}>
      {children}
    </OrderContext.Provider>
  );
}

export function useOrder() {
  const context = useContext(OrderContext);
  if (context === undefined) {
    throw new Error('useOrder must be used within an OrderProvider');
  }
  return context;
}