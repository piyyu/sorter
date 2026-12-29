import { useState, useEffect } from "react";
import axios from "axios";
import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import ApplicationWorkspace from "./components/ApplicationWorkspace";
import CandidateList from "./components/CandidateList";
import CandidateReview from "./components/CandidateReview";

const API_BASE = `${import.meta.env.VITE_API_URL || "http://localhost:5000"}/api/applications`;

export default function App() {
  const [applications, setApplications] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [activeTab, setActiveTab] = useState("sorter");

  useEffect(() => {
    async function loadApplications() {
      try {
        const res = await axios.get(API_BASE);
        setApplications(res.data);
        if (res.data.length > 0) {
          setSelectedId(res.data[0]._id);
        }
      } catch (error) {
        console.error("Error fetching applications:", error);
      }
    }
    loadApplications();
  }, []);

  const selectedApplication =
    applications.find((app) => app._id === selectedId) || applications[0] || null;

  function handleCreated(newApp) {
    setApplications((prev) => [newApp, ...prev]);
    setSelectedId(newApp._id);
  }

  function handleStatusUpdated(updatedApp) {
    setApplications((prev) =>
      prev.map((app) => (app._id === updatedApp._id ? updatedApp : app))
    );
  }

  return (
    <div className="min-h-screen bg-[#f7f7fb] text-[#24232b] xl:h-screen xl:overflow-hidden">
      <Sidebar
        numberOfProcessed={applications.length}
        activeTab={activeTab}
        onSelectTab={setActiveTab}
      />
      <div className="xl:ml-[228px]">
        <Topbar />
        <main className="grid h-auto grid-cols-1 gap-4 p-3 sm:gap-5 sm:p-5 xl:h-[calc(100vh-72px)] xl:grid-cols-[minmax(0,1.08fr)_minmax(430px,.92fr)] xl:gap-6">
          {activeTab === "sorter" ? (
            <ApplicationWorkspace
              selectedApplication={selectedApplication}
              onCreated={handleCreated}
            />
          ) : (
            <CandidateList
              applications={applications}
              selectedId={selectedApplication?._id}
              onSelect={setSelectedId}
            />
          )}

          <CandidateReview
            application={selectedApplication}
            onStatusUpdated={handleStatusUpdated}
          />
        </main>
      </div>
    </div>
  );
}