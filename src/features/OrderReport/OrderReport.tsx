import React, { useState } from 'react';

interface Order {
  id: number;
  description: string;
  received: boolean;
}

const OrderReport: React.FC = () => {
  // Mock data for reported orders from the restaurant
  const [orders, setOrders] = useState<Order[]>([
    { id: 1, description: 'Pizza Margherita', received: false },
    { id: 2, description: 'Caesar Salad', received: false },
    { id: 3, description: 'Spaghetti Carbonara', received: false },
  ]);

  const handleReceivedChange = (id: number) => {
    setOrders((prevOrders) =>
      prevOrders.map((order) =>
        order.id === id ? { ...order, received: !order.received } : order
      )
    );
  };

  return (
    <div className="max-w-md mx-auto p-4 border rounded shadow-lg">
      <h1 className="text-xl font-bold mb-4">Reported Orders</h1>

      {orders.length === 0 ? (
        <p>No reported orders available.</p>
      ) : (
        orders.map((order) => (
          <div key={order.id} className="mb-4 p-2 border rounded">
            <h2 className="text-lg font-semibold">{order.description}</h2>
            <label className="block mb-2">
              Received:
              <input
                type="checkbox"
                checked={order.received}
                onChange={() => handleReceivedChange(order.id)}
                className="ml-2"
              />
            </label>
          </div>
        ))
      )}
    </div>
  );
};

export default OrderReport;
