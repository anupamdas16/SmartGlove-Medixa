import { useState } from "react";
import Sidebar from "../components/Patient/Sidebar";
import DashboardHome from "../components/Patient/DashboardHome";
import FindDoctors from "../components/Patient/FindDoctor";
import MyAppointments from "../components/Patient/MyAppointments";
import PatientProfile  from "../components/Patient/PatientProfile";
import MedicalRecords from "../components/Patient/MedicalRecords";
import AIInsights from "../components/Patient/AIInsights";

export default function PatientPage() {
  const [active, setActive] = useState("Dashboard");

  const renderPage = () => {
    switch (active) {
      case "Dashboard":
        return <DashboardHome />;
      case "Find Doctors":
        return <FindDoctors/>;
      case "My Appointments":
        return <MyAppointments/>;
      case "Profile": 
        return <PatientProfile />;
      case "Medical Records": 
        return <MedicalRecords />;
      case "AI Insights": 
        return <AIInsights />;
      case "Notifications": 
        return < Notifications/>;
      default:
        return <FindDoctors />;
    }
  };

  return (
    <div className="flex bg-blue-100 min-h-screen fixed">
      <Sidebar active={active} setActive={setActive} />

      <div className="flex-1 flex flex-col">
        {renderPage()}
      </div>

    </div>
  );
}