import { Routes, Route, Link } from 'react-router-dom';
import DashboardHome from "../pages/dashboard/DashboardHome";
import DashboardReports from "../pages/dashboard/DashboardReports";

const Dashboard = () => {
  return (
    <div>
      <h1>Dashboard Main</h1>
      <nav>
        <Link to="/dashboard/home">Dashboard Home</Link> | 
        <Link to="/dashboard/reports">Dashboard Reports</Link>
      </nav>
      
      <Routes>
        <Route path="home" element={<DashboardHome />} />
        <Route path="reports" element={<DashboardReports />} />
      </Routes>
    </div>
  );
};

export default Dashboard;