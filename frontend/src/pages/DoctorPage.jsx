import { useState } from "react";
import DoctorSidebar from "../components/Doctor/DoctorSidebar";
import DoctorDashboard from "../components/Doctor/DoctorDashboard";

export default function DoctorLayout() {
  const [active, setActive] = useState("Dashboard");

  const renderContent = () => {
    switch (active) {
      case "Dashboard":
        return <DoctorDashboard />;
      case "Appointments":
        return <div className="p-6">Appointments Page</div>;
      case "Patients":
        return <div className="p-6">Patients Page</div>;
      case "Video Consult":
        return <div className="p-6">Video Call System</div>;
      case "Prescriptions":
        return <div className="p-6">Prescription Page</div>;
      case "Earnings":
        return <div className="p-6">Earnings Dashboard</div>;
      case "AI Insights":
        return <div className="p-6">AI Insights</div>;
      default:
        return <DoctorDashboardHome />;
    }
  };

  return (
    <div className="flex bg-blue-50">
      {/* Sidebar */}
      <DoctorSidebar active={active} setActive={setActive} />

      {/* Main Content */}
      <div className="flex-1">{renderContent()}</div>
    </div>
  );
}