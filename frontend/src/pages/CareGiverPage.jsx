import { useState } from "react";
import CareGiverSidebar from "../components/CareGiver/CareGiverSidebar";
import CareGiverDashboard from "../components/CareGiver/CareGiverDashboard";
import CareGiverPatients from "../components/CareGiver/CareGiverPatients";
import CareGiverMonitoring from "../components/CareGiver/CareGiverMonitoring";
import CareGiverGestureHistory from "../components/CareGiver/CareGiverGestureHistory";
import CareGiverAppointments from "../components/CareGiver/CareGiverAppointments";
import CareGiverProfile from "../components/CareGiver/CareGiverProfile";
import { ContentFrame } from "../components/CareGiver/CareGiverUI";

const screens = {
  Dashboard: CareGiverDashboard,
  "My Patients": CareGiverPatients,
  "Live Monitoring": CareGiverMonitoring,
  "Gesture History": CareGiverGestureHistory,
  Appointments: CareGiverAppointments,
  "My Profile": CareGiverProfile,
};

export default function CareGiverPage() {
  const [active, setActive] = useState("Dashboard");
  const [monitoringPatientId, setMonitoringPatientId] = useState("PT-2041");
  const ActiveScreen = screens[active] || CareGiverDashboard;
  const openMonitoring = (patientId) => {
    setMonitoringPatientId(patientId);
    setActive("Live Monitoring");
  };

  const screenProps = active === "My Patients"
    ? { onMonitorPatient: openMonitoring }
    : active === "Live Monitoring"
      ? { patientId: monitoringPatientId, onPatientChange: setMonitoringPatientId }
      : {};

  return (
    <div className="flex min-h-screen flex-col bg-blue-100 md:h-screen md:flex-row md:overflow-hidden">
      <CareGiverSidebar active={active} onSelect={setActive} />
      <ContentFrame>
        <ActiveScreen {...screenProps} />
      </ContentFrame>
    </div>
  );
}
