// //UI Components
// import { Card } from "@/components/ui/card";

// // Icons
// import { Play } from "lucide-react";

// //Assets
// import bus_body_building from "@/assets/images/bus_body_building.png";

// //Redux
// import { useDispatch } from "react-redux";
// import {
//   selectedVideo,
//   openVideoModal,
// } from "@/redux/slice/state/training/trainingSlice";

// //Types
// interface video {
//   tid: number;
//   division_name: string;
//   emission_type: string;
//   application_type: string;
//   model_name: string;
//   content_title: string;
//   file_name: string;
//   total_count: number;
//   file_url: string;
// }

// interface VideoCardProps {
//   video: video;
// }

// const VideoCard = ({ video }: VideoCardProps) => {
//   const dispatch = useDispatch();

//   // Dispatch to open modal on click
//   const handleClick = (video: any) => {
//     dispatch(openVideoModal(video));
//     dispatch(selectedVideo(video));
//   };

//   return (
//     <Card
//       className="h-35 flex rounded-[8px] p-3 shadow-xl overflow-hidden cursor-pointer"
//       onClick={() => handleClick(video)}
//     >
//       <div className="flex flex-col space-y-3">
//         <div className="relative aspect-video flex w-64 h-18 gap-1.5">
//           <div className="size-18 relative aspect-video rounded-[4px] overflow-hidden">
//             {/* Thumbnail image */}
//             <img
//               src={bus_body_building}
//               className="w-full h-full object-cover"
//             />
//             {/* Play icon overlay */}
//             <div className="absolute inset-0 flex items-center justify-center">
//               <div className="bg-black/50 rounded-full p-2">
//                 <Play className="h-5 w-5 text-white" />
//               </div>
//             </div>
//             {/* Video duration label
//             <div className="absolute bottom-2 right-2 bg-black/70 text-white text-xs px-1.5 py-0.5 rounded">
//               {video.duration}
//             </div> */}
//           </div>
//           {/* Title and author */}
//           <div className="w-45 h-17 gap-1">
//             <h3 className="font-medium text-xs lg:text-sm mb-2 line-clamp-2">
//               {video.content_title}
//             </h3>

//             <span className="flex items-center gap-1 text-[12px]">
//               {/* Author icon */}
//               {/* <svg
//                 xmlns="http://www.w3.org/2000/svg"
//                 width="12"
//                 height="12"
//                 viewBox="0 0 24 24"
//                 fill="none"
//                 stroke="currentColor"
//                 strokeWidth="2"
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//               >
//                 <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
//                 <circle cx="12" cy="7" r="4"></circle>
//               </svg>
//               {video.author.name}({video.author.id}) */}
//             </span>
//           </div>
//         </div>

//         <div className="border"></div>

//         {/* Views and uploaded date */}
//         {/* <div className="w-full flex justify-between text-xs text-gray-500">
//           <span className="flex items-center gap-1">
//             <Eye className="h-3 w-3" />
//             {video.views} Views
//           </span>
//           <span className="flex items-center gap-1">
//             <Calendar className="h-3 w-3" />
//             {video.uploadedAt}
//           </span>
//         </div> */}
//       </div>
//     </Card>
//   );
// };

// export default VideoCard;

import { Card } from "@/components/ui/card";
import { Play, Eye, Calendar } from "lucide-react";
import bus_body_building from "@/assets/images/bus_body_building.png";
import { useDispatch } from "react-redux";
import {
  setSelectedVideo,
  openVideoModal,
} from "@/redux/slice/state/training/trainingSlice";

// Types
interface video {
  tid: number;
  division_name: string;
  emission_type: string;
  application_type: string;
  model_name: string;
  content_title: string;
  file_name: string;
  total_count: number;
  file_url: string;
  // Optionally extend with these
  views?: number;
  uploadedAt?: string;
  duration?: string;
}

interface VideoCardProps {
  video: video;
}

const VideoCard = ({ video }: VideoCardProps) => {
  const dispatch = useDispatch();

  const handleClick = () => {
    dispatch(openVideoModal(video.file_name));
    dispatch(setSelectedVideo(video));
  };

  return (
    <Card
      className=" hover:scale-[1.01] rounded-2xl p-3 cursor-pointer bg-white dark:bg-gray-950"
      onClick={handleClick}
    >
      <div className="flex gap-4">
        {/* Thumbnail */}
        <div className="relative w-35 h-25 rounded-xl overflow-hidden shadow-xs">
          <img
            src={bus_body_building}
            alt="video thumbnail"
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
          {/* Play icon overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex items-center justify-center">
            <div className="bg-white/80 rounded-full p-2 group-hover:bg-white">
              <Play className="h-5 w-5 text-black group-hover:scale-110 transition" />
            </div>
          </div>
          {/* Duration */}
          {video.duration && (
            <div className="absolute bottom-2 right-2 bg-black/70 text-white text-[10px] px-2 py-0.5 rounded">
              {video.duration}
            </div>
          )}
        </div>

        {/* Video Info */}
        <div className="flex-1 flex flex-col justify-between">
          {/* Title */}
          <h3 className="text-xs font-semibold leading-snug text-gray-800 dark:text-white line-clamp-2">
            {video.content_title}
          </h3>

          {/* Metadata */}
          <div className="text-xs text-gray-500 mt-2 space-y-1">
            <p>
              {video.division_name} / {video.application_type} /{" "}
              {video.model_name}
            </p>

            <div className="flex justify-between items-center mt-2">
              {video.views !== undefined && (
                <span className="flex items-center gap-1">
                  <Eye className="h-4 w-4" />
                  {video.views} views
                </span>
              )}

              {video.uploadedAt && (
                <span className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  {video.uploadedAt}
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default VideoCard;
