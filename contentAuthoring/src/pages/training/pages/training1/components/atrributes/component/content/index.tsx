//Table
import { ColumnDef } from "@tanstack/react-table";

//Global Components
import GlobalTable from "@/components/core/table";
import { TrainingVideo } from "@/redux/slice/api/training/types";

interface VideoDetailsTableProps {
  videos: TrainingVideo[];
  onVideoSelect: (video: TrainingVideo) => void;
}

// Define table columns with cell renderers
const columns: ColumnDef<TrainingVideo>[] = [
  {
    accessorKey: "tid",
    header: "Topic_Id",
  },
  {
    accessorKey: "content_title",
    header: "Content_Title",
  },
];

const Content: React.FC<VideoDetailsTableProps> = ({
  videos,
  onVideoSelect,
}) => {
  if (!videos || videos.length === 0) {
    return (
      <div className="h-full flex items-center justify-center text-gray-500">
        <div className="text-center">
          <p>Select A Topic To View A Video Details</p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full">
      {/* Render global table with data and columns */}
      <GlobalTable<TrainingVideo>
        data={videos}
        columns={columns}
        onRowClick={(video) => onVideoSelect(video)}
      />
    </div>
  );
};

export default Content;
