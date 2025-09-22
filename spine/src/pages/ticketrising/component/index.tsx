import { useState } from "react";
import AddItems from "./Pages/AddItems";
import ItemList from "./Pages/ItemList.tsx";

const TicketRising = () => {
  const [refresh, setRefresh] = useState(false);

  const reload = () => setRefresh(!refresh);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Ticket Rising</h1>
      <AddItems refresh={reload} />
      <ItemList refresh={refresh} />
    </div>
  );
};

export default TicketRising;
