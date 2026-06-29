import Header from "./components/layout/Header";
import Sidebar from "./components/layout/SideBar";
import StatsCard from "./components/dashboard/StatsCard";
import { FiPackage, FiTruck, FiMapPin, FiClock } from "react-icons/fi";
import { useState } from "react";
import ShipmentTable from "./components/dashboard/ShipmentTable";
import {shipments} from "./data/shipments.js";


function App() {
  const [search,setSearch] = useState("");

    
  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar />


      <main className="flex-1 p-6">
        <Header/>

        {/* Dashboard Content */}
        <div className="mt-6">
          {/* Stats Cards */}
          <div className="grid grid-cols-4 gap-6">
            <StatsCard
              title="Total Shipments"
              value="1,284"
              percentage="+12.5%"
              isIncrease={true}
              icon={<FiPackage size={24} />}
            />

            <StatsCard
              title="In Transit"
              value="324"
              percentage="+8.2%"
              isIncrease={true}
              icon={<FiTruck size={24} />}
            />

            <StatsCard
              title="Delivered"
              value="856"
              percentage="+15.3%"
              isIncrease={true}
              icon={<FiMapPin size={24} />}
            />

            <StatsCard
              title="Delayed"
              value="104"
              percentage="-4.1%"
              isIncrease={false}
              icon={<FiClock size={24} />}
            />
          </div>

          {/* Table */}
          <ShipmentTable shipments={shipments} />
        </div>
      </main>
    </div>
  );  
}

export default App;