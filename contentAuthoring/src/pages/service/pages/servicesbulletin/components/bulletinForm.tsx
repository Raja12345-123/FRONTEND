import { useState } from "react";
import { Bulletin } from "../types";
import { saveBulletin } from "../api";

export default function BulletinForm() {
  const [division, setDivision] = useState("");
  const [emission, setEmission] = useState("");
  const [model, setModel] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // Handle search logic here
    console.log('Search with:', { division, emission, model });
  };

  const handleReset = () => {
    setDivision("");
    setEmission("");
    setModel("");
  };

  return (
    <div className="h-full">
      {/* Right side content with Attributes table */}
      <div className="p-6">
        <div className="bg-white rounded-lg">
          {/* Attributes Header */}
          <div className="mb-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Attributes</h2>
            
            {/* Table */}
            <div className="border border-gray-200 rounded-lg overflow-hidden">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-r border-gray-200">ID</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-r border-gray-200">Aggregate Name</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Pdf File Name</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  <tr>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 border-r border-gray-200">-</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 border-r border-gray-200">-</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">-</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
        
        {/* Form Section */}
        <div className="bg-white rounded-lg mt-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Two Column Layout for Basic Info */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Left Column */}
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-blue-600 mb-2">
                    Division
                  </label>
                  <select 
                    value={division}
                    onChange={(e) => setDivision(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="">Select Division</option>
                    <option value="automotive">Automotive</option>
                    <option value="commercial">Commercial</option>
                    <option value="construction">Construction</option>
                    <option value="agriculture">Agriculture</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-blue-600 mb-2">
                    Model
                  </label>
                  <select 
                    value={model}
                    onChange={(e) => setModel(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="">Select Model</option>
                    <option value="model1">Model A</option>
                    <option value="model2">Model B</option>
                    <option value="model3">Model C</option>
                    <option value="model4">Model D</option>
                  </select>
                </div>
              </div>

              {/* Right Column */}
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-blue-600 mb-2">
                    Emission
                  </label>
                  <select 
                    value={emission}
                    onChange={(e) => setEmission(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="">Select Emission</option>
                    <option value="bs4">BS4</option>
                    <option value="bs6">BS6</option>
                    <option value="euro4">Euro 4</option>
                    <option value="euro5">Euro 5</option>
                    <option value="euro6">Euro 6</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Bottom buttons */}
            <div className="flex justify-end space-x-4 mt-8 pt-4 border-t border-gray-200">
              <button
                type="button"
                onClick={handleReset}
                className="px-6 py-2 border border-gray-300 text-gray-700 rounded hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                Reset
              </button>
              <button
                type="submit"
                className="px-6 py-2 bg-red-600 text-white rounded hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500"
              >
                Search
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}