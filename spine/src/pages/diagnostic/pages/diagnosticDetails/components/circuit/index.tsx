//Global Components
import GlobalTable from "@/components/core/table";

//Table
import { ColumnDef } from "@tanstack/react-table";

interface CircuitDescription {
  sensor_pin_no: number;
  ecu_pin_number: number;
  wiring_color_codes: string;
  wiring_function: string;
}

const circuitDescriptionRowData: CircuitDescription[] = [
  {
    sensor_pin_no: 1,
    ecu_pin_number: 63,
    wiring_color_codes: "0.5 L/P",
    wiring_function: "Ground",
  },
  {
    sensor_pin_no: 2,
    ecu_pin_number: 95,
    wiring_color_codes: "0.5 R/G",
    wiring_function: "Signal",
  },
  {
    sensor_pin_no: 3,
    ecu_pin_number: 87,
    wiring_color_codes: "0.5 B/W",
    wiring_function: "Supply",
  },
];

const circuitDescriptionColumnData: ColumnDef<CircuitDescription>[] = [
  {
    accessorKey: "sensor_pin_no",
    header: "From Sensor Pin No",
    cell: (info) => info.getValue(),
    filterFn: "equals",
  },
  {
    accessorKey: "ecu_pin_number",
    header: "To ECU J1 Pin No.",
    cell: (info) => info.getValue(),
    filterFn: "equals",
  },
  {
    accessorKey: "wiring_color_codes",
    header: "Wiring Color Code",
    cell: (info) => info.getValue(),
    filterFn: "equals",
  },
  {
    accessorKey: "wiring_function",
    header: "Wiring Function",
    cell: (info) => info.getValue(),
    filterFn: "equals",
  },
];

const Circuit = () => {
  return (
    <div className="flex flex-col gap-12 lg:gap-8 lg:w-full">
      {/* Circuit Description Table */}
      <div className="flex flex-col gap-5 ">
        <div className="text-xl font-medium">Circuit Description</div>
        <div className="border-1 rounded-xl overflow-x-auto ">
          <GlobalTable<CircuitDescription>
            data={circuitDescriptionRowData}
            columns={circuitDescriptionColumnData}
          />
        </div>
      </div>
      {/* Circuit Inspection Table (same data for now) */}
      <div className="flex flex-col gap-5">
        <div className="text-xl font-medium">Circuit Inspection</div>
        <div className="border-1 rounded-xl">
          <GlobalTable<CircuitDescription>
            data={circuitDescriptionRowData}
            columns={circuitDescriptionColumnData}
          />
        </div>
      </div>
    </div>
  );
};

export default Circuit;
