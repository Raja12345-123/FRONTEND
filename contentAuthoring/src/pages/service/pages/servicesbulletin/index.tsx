import { useEffect, useState } from "react";
import SeriesTree from "./components/seriesTree";
import BulletinForm from "./components/bulletinForm";
import { fetchSeries } from "./api";
import { Series } from "./types";

export default function ServicesBulletinPage() {
  const [series, setSeries] = useState<Series[]>([]);
  const [selected, setSelected] = useState<string[]>([]);

  useEffect(() => {
    fetchSeries().then(setSeries);
  }, []);

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header with breadcrumb */}
      <div className="bg-white border-b border-gray-200 px-6 py-3">
        <div className="flex items-center space-x-2 text-sm text-gray-600">
          <span className="cursor-pointer hover:text-blue-600">←</span>
          <span className="cursor-pointer hover:text-blue-600 text-orange-600">Home</span>
          <span className="text-gray-400">></span>
          <span className="text-orange-600 font-medium">Shop-Manual</span>
        </div>
      </div>
      
      {/* Main Content */}
      <div className="flex" style={{ height: 'calc(100vh - 60px)' }}>
        {/* Left Panel - Tree Structure */}
        <div className="w-1/3 bg-white border-r border-gray-200 overflow-y-auto">
          <SeriesTree 
            series={series} 
            selected={selected} 
            onChange={setSelected} 
          />
        </div>
        
        {/* Right Panel - Form and Attributes */}
        <div className="flex-1 bg-white overflow-y-auto">
          <BulletinForm />
        </div>
      </div>
    </div>
  );
}