import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";

interface Model {
  id: number;
  market: string; // Domestic/Export/Non Auto
  emission: string; // BS 6, BS 3, Euro 5, etc.
  appType: string; // New column
  model: string; // Vehicle model
  fert: string; // New column
}

const initialModels: Model[] = [
  {
    id: 1,
    market: "Domestic",
    emission: "BS6",
    appType: "Pro 6000",
    model: "pro 6048",
    fert: "92804343",
  },
  {
    id: 2,
    market: "Domestic",
    emission: "BS6",
    appType: "Pro 6000",
    model: "pro 6048",
    fert: "92805370",
  },
  {
    id: 3,
    market: "Domestic",
    emission: "BS6",
    appType: "Pro 6000",
    model: "pro 6048",
    fert: "92805375",
  },
  {
    id: 4,
    market: "Domestic",
    emission: "BS6",
    appType: "Pro 6000",
    model: "pro 6048",
    fert: "92805384",
  },
  {
    id: 5,
    market: "Domestic",
    emission: "BS6",
    appType: "Pro 6000",
    model: "pro 6048",
    fert: "92805393",
  },
  {
    id: 6,
    market: "Domestic",
    emission: "BS6",
    appType: "Pro 6000",
    model: "pro 6048",
    fert: "92806104",
  },
  {
    id: 7,
    market: "Domestic",
    emission: "BS6",
    appType: "Pro 6000",
    model: "pro 6048",
    fert: "92807976",
  },
  {
    id: 8,
    market: "Domestic",
    emission: "BS6",
    appType: "Pro 6000",
    model: "pro 6048",
    fert: "92807912",
  },
  {
    id: 9,
    market: "Domestic",
    emission: "BS6",
    appType: "pro 3000",
    model: "pro3019",
    fert: "99205041",
  },
  {
    id: 10,
    market: "Export",
    emission: "BS1",
    appType: "-",
    model: "-",
    fert: "-",
  },
];

interface SBomModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SbomModalMigration: React.FC<SBomModalProps> = ({ isOpen, onClose }) => {
  const [modelList, setModelList] = useState<Model[]>(initialModels);
  const [migrationList, setMigrationList] = useState<Model[]>([]);
  const [selectedModelIds, setSelectedModelIds] = useState<number[]>([]);
  const [selectedMigrationIds, setSelectedMigrationIds] = useState<number[]>(
    []
  );
  const [searchModel, setSearchModel] = useState("");
  const [searchMigration, setSearchMigration] = useState("");
  const [showPopup, setShowPopup] = useState(false);

  // NEW: top radio group state
  const [selectedOption, setSelectedOption] = useState("Parts");

  const toggleSelect = (id: number, from: "model" | "migration") => {
    if (from === "model") {
      setSelectedModelIds((prev) =>
        prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
      );
    } else {
      setSelectedMigrationIds((prev) =>
        prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
      );
    }
  };

  const addToMigration = () => {
    const selected = modelList.filter((m) => selectedModelIds.includes(m.id));
    setMigrationList((prev) => [...prev, ...selected]);
    setModelList((prev) =>
      prev.filter((m) => !selectedModelIds.includes(m.id))
    );
    setSelectedModelIds([]);
  };

  const removeFromMigration = () => {
    const selected = migrationList.filter((m) =>
      selectedMigrationIds.includes(m.id)
    );
    setModelList((prev) => [...prev, ...selected]);
    setMigrationList((prev) =>
      prev.filter((m) => !selectedMigrationIds.includes(m.id))
    );
    setSelectedMigrationIds([]);
  };

  const filteredModels = modelList.filter((m) =>
    m.model.toLowerCase().includes(searchModel.toLowerCase())
  );
  const filteredMigrations = migrationList.filter((m) =>
    m.model.toLowerCase().includes(searchMigration.toLowerCase())
  );

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-7xl w-full h-[700px] overflow-hidden flex flex-col">
        <DialogHeader>
          <DialogTitle>Migration Management</DialogTitle>
        </DialogHeader>

        {/* Top radio button group */}
        <div className="flex gap-6 px-4 py-2 border-b">
          {[
            "Parts",
            "Shop Manual",
            "Wall Chart",
            "Diagnostic",
            "Training",
            "Flat Rate Manual",
          ].map((option) => (
            <label
              key={option}
              className="flex items-center gap-2 cursor-pointer"
            >
              <input
                type="radio"
                name="docType"
                value={option}
                checked={selectedOption === option}
                onChange={() => setSelectedOption(option)}
                className="text-red-500 focus:ring-red-500"
              />
              <span className="font-semibold">{option}</span>
            </label>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-6 flex-1 overflow-y-auto mt-4">
          {/* Model List */}
          <div className="border rounded-lg p-4 shadow-sm flex flex-col">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-semibold">Model List</h3>
              <div className="flex items-center border rounded px-2">
                <Input
                  placeholder="Search model"
                  value={searchModel}
                  onChange={(e) => setSearchModel(e.target.value)}
                  className="w-40 border-0 focus:ring-0"
                />
                <Search size={18} className="text-gray-500" />
              </div>
            </div>
            <div className="flex-1 overflow-y-auto">
              <table className="w-full border">
                <thead>
                  <tr className="bg-gray-100 text-left">
                    <th className="p-2">#</th>
                    <th className="p-2">S.No</th>
                    <th className="p-2">FERT</th>
                    <th className="p-2">Model</th>
                    <th className="p-2">App.Type</th>
                    <th className="p-2">Emission</th>
                    <th className="p-2">Market</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredModels.map((m, idx) => (
                    <tr key={m.id} className="border-t">
                      <td className="p-2">
                        <input
                          type="checkbox"
                          checked={selectedModelIds.includes(m.id)}
                          onChange={() => toggleSelect(m.id, "model")}
                        />
                      </td>
                      <td className="p-2">{idx + 1}</td>
                      <td className="p-2">{m.fert}</td>
                      <td className="p-2">{m.model}</td>
                      <td className="p-2">{m.appType}</td>
                      <td className="p-2">{m.emission}</td>
                      <td className="p-2">{m.market}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-3 flex gap-2 justify-end">
              <Button
                className="bg-gray-600 text-white hover:bg-gray-700"
                onClick={onClose}
              >
                Cancel
              </Button>
              <Button
                onClick={addToMigration}
                disabled={!selectedModelIds.length}
              >
                Add to Selection ({selectedModelIds.length})
              </Button>
            </div>
          </div>

          {/* Migration List */}
          <div className="border rounded-lg p-4 shadow-sm flex flex-col">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-semibold">Migration List</h3>
              <div className="flex items-center border rounded px-2">
                <Input
                  placeholder="Search model"
                  value={searchMigration}
                  onChange={(e) => setSearchMigration(e.target.value)}
                  className="w-40 border-0 focus:ring-0"
                />
                <Search size={18} className="text-gray-500" />
              </div>
            </div>
            <div className="flex-1 overflow-y-auto">
              <table className="w-full border">
                <thead>
                  <tr className="bg-gray-100 text-left">
                    <th className="p-2">#</th>
                    <th className="p-2">S.No</th>
                    <th className="p-2">FERT</th>
                    <th className="p-2">Model</th>
                    <th className="p-2">App.Type</th>
                    <th className="p-2">Emission</th>
                    <th className="p-2">Market</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredMigrations.map((m, idx) => (
                    <tr key={m.id} className="border-t">
                      <td className="p-2">
                        <input
                          type="checkbox"
                          checked={selectedMigrationIds.includes(m.id)}
                          onChange={() => toggleSelect(m.id, "migration")}
                        />
                      </td>
                      <td className="p-2">{idx + 1}</td>
                      <td className="p-2">{m.fert}</td>
                      <td className="p-2">{m.model}</td>
                      <td className="p-2">{m.appType}</td>
                      <td className="p-2">{m.emission}</td>
                      <td className="p-2">{m.market}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-3 flex gap-2 justify-end">
              <Button
                className="bg-gray-600 text-white hover:bg-gray-700"
                onClick={onClose}
              >
                Cancel
              </Button>
              <Button
                onClick={removeFromMigration}
                disabled={!selectedMigrationIds.length}
              >
                Remove
              </Button>
            </div>
          </div>
        </div>
        {/* ✅ Manual Popup */}
        {showPopup && (
          <div
            className="fixed inset-0 flex items-center justify-center z-50"
            style={{ backgroundColor: "rgb(149 149 149 / 40%)" }} // light grey with transparency
          >
            <div className="bg-white p-6 rounded-xl shadow-lg w-80 text-center">
              <h2 className="text-lg font-semibold mb-4">
                Migration Completed
              </h2>
              <p className="mb-6 text-gray-600">
                Your migration process has been successfully initiated.
              </p>
              <button
                onClick={() => setShowPopup(false)}
                className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg"
              >
                Close
              </button>
            </div>
          </div>
        )}

        {/* Bottom global actions */}
        <div className="mt-6 flex justify-center gap-4">
          <Button variant="destructive">Move Files</Button>
          <Button variant="destructive">Launch Announcement</Button>
          <Button variant="destructive">Launch Bulletin</Button>
          <Button variant="destructive" onClick={() => setShowPopup(true)}>
            Initiate Migration
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default SbomModalMigration;
