import { useState } from "react";
import Structure from "./component/structure";
import BulletinForm from "./bulletinForm/bulletinForm";

export default function ServicesBulletinPage() {
  const [selectedStructure, setSelectedStructure] = useState<any>(null);

  const handleStructureChange = (selection: any) => {
    setSelectedStructure(selection);
    console.log('Structure selection changed:', selection);
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#f8f9fa' }}>
      {/* Header with breadcrumb - matching the screenshot */}
      <div className="bg-white px-6 py-4" style={{ borderBottom: '1px solid #e9ecef' }}>
        <div className="flex items-center space-x-2 text-sm">
          <span className="cursor-pointer text-gray-600 hover:text-blue-600">←</span>
          <span className="cursor-pointer text-blue-600 hover:text-blue-700">Home</span>
          <span className="text-gray-400"></span>
          <span className="text-blue-600 font-medium">Services-Bulletin</span>
        </div>
      </div>
      
      {/* Main Content - matching the screenshot layout */}
      <div className="flex" style={{ height: 'calc(100vh - 80px)' }}>
        {/* Left Panel - Tree Structure */}
        <div className="bg-white" style={{ width: '400px', borderRight: '1px solid #dee2e6' }}>
          <Structure onSelectionChange={handleStructureChange} />
        </div>
        
        {/* Right Panel - Content Area */}
        <div className="flex-1 bg-white overflow-y-auto">
          <div className="h-full">
            {/* Attributes Header - matching screenshot */}
            <div className="px-6 py-4" style={{ borderBottom: '1px solid #e9ecef' }}>
              <h2 className="text-xl font-semibold" style={{ color: '#495057' }}>Attributes</h2>
            </div>
            
            {/* Attributes Table - exactly like screenshot */}
            <div className="px-6 py-4">
              <div className="bg-white" style={{ border: '1px solid #dee2e6', borderRadius: '4px' }}>
                <table className="w-full">
                  <thead>
                    <tr style={{ backgroundColor: '#f8f9fa', borderBottom: '1px solid #dee2e6' }}>
                      <th className="px-4 py-3 text-left text-sm font-medium" style={{ color: '#6c757d' }}>ID</th>
                      <th className="px-4 py-3 text-left text-sm font-medium" style={{ color: '#6c757d' }}>Aggregate Name</th>
                      <th className="px-4 py-3 text-left text-sm font-medium" style={{ color: '#6c757d' }}>Pdf File Name</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr style={{ borderBottom: '1px solid #dee2e6' }}>
                      <td className="px-4 py-4 text-sm" style={{ color: '#6c757d' }}>-</td>
                      <td className="px-4 py-4 text-sm" style={{ color: '#6c757d' }}>-</td>
                      <td className="px-4 py-4 text-sm" style={{ color: '#6c757d' }}>-</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
            
            {/* Selected structure display - if needed */}
            {selectedStructure && (
              <div className="mx-6 mb-4 p-3" style={{ backgroundColor: '#e3f2fd', border: '1px solid #bbdefb', borderRadius: '4px' }}>
                <h4 className="font-medium mb-2" style={{ color: '#0d47a1' }}>Selected Structure</h4>
                <div className="text-sm" style={{ color: '#1565c0' }}>
                  <p><strong>Level:</strong> {selectedStructure.level}</p>
                  {selectedStructure.division && (
                    <p><strong>Division:</strong> {selectedStructure.division.div_name}</p>
                  )}
                  {selectedStructure.emission && (
                    <p><strong>Emission:</strong> {selectedStructure.emission.emission_type}</p>
                  )}
                  {selectedStructure.application && (
                    <p><strong>Application:</strong> {selectedStructure.application.application_name}</p>
                  )}
                </div>
              </div>
            )}
            
            {/* Bulletin Form */}
            <div className="px-6 pb-6">
              <BulletinForm />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
