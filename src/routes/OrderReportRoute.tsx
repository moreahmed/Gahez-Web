import React from 'react';
import { Route, Routes } from 'react-router-dom';
import OrderReport from '../features/OrderReport/OrderReport';

const OrderReportRoute: React.FC = () => {
  return (
    <Routes>
      <Route path="/order-report" element={<OrderReport />} />
    </Routes>
  );
};

export default OrderReportRoute;
