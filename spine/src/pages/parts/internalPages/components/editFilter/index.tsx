//Routing
import { Link } from "react-router-dom";

//Assets
import { Pencil } from "lucide-react";

const EditFilter = () => {
  const stored = localStorage.getItem("searchSelection");
  const data = stored ? JSON.parse(stored) : null;
  if (!data) return <p>No data found</p>; // No filter data

  return (
    <section className="flex justify-center items-center gap-2 border-1 px-4 py-1 rounded-xl md:rounded-sm shadow-md md:shadow-sm flex-wrap cursor-pointer">
      {/* Search by */}
      <div className="flex items-center gap-2 md:gap-1.5">
        <span>Search :</span>
        <span className="font-bold">
          {data.type
            ? `Advance`
            : // ${data.type.charAt(0).toUpperCase() + data.type.slice(1)}
              "Aggregate"}
        </span>
      </div>

      {/* Edit button */}
      <Link to="/parts" onClick={(e) => e.stopPropagation()}>
        <div className="bg-gray-100 border-2 p-1.5 md:p-1 md:py-0.5 rounded-sm">
          <Pencil className="text-primary w-5 md:w-4" />
        </div>
      </Link>
    </section>
  );
};

export default EditFilter;
