// import { useState } from "react";

// //Components
// import Sidebar from "../../components/sidebar";
// import VideoPlayer from "../../components/videoplayer";

// //Global Components
// import BreadcrumbComponent from "@/components/core/breadcrumb";

// //Assets
// import bus_body_building_guidline from "@/assets/videos/bus_body_building_guidline.mp4";

// //Types
// interface Video {
//   id: string;
//   title: string;
//   thumbnail: string;
//   duration: string;
//   author: {
//     name: string;
//     id: string;
//   };
//   views: number;
//   uploadedAt: string;
//   videoUrl: string;
// }

// // Static video list
// const videos: Video[] = [
//   {
//     id: "1",
//     title: "Wheel Rim run-out checking process",
//     thumbnail: "/placeholder.svg?height=180&width=320",
//     duration: "2:53",
//     author: { name: "Abhishek Adaniya", id: "42548" },
//     views: 515,
//     uploadedAt: "2 Days ago",
//     videoUrl:
//       "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
//   },
//   {
//     id: "2",
//     title: "Palm coupling and electrical connection",
//     thumbnail: "/placeholder.svg?height=180&width=320",
//     duration: "3:47",
//     author: { name: "Ashish Tripathi", id: "33566" },
//     views: 273,
//     uploadedAt: "15 Days ago",
//     videoUrl:
//       "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
//   },
//   {
//     id: "3",
//     title: "AMT 9-Speed Transmission Inspection",
//     thumbnail: "/placeholder.svg?height=180&width=320",
//     duration: "5:49",
//     author: { name: "Ashish Tripathi", id: "33566" },
//     views: 3715,
//     uploadedAt: "2 Months ago",
//     videoUrl:
//       "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
//   },
//   {
//     id: "4",
//     title: "HD BSVI - Fuel Coaching and Cruise",
//     thumbnail: "/placeholder.svg?height=180&width=320",
//     duration: "1:09",
//     author: { name: "admin", id: "1" },
//     views: 2965,
//     uploadedAt: "2 Months ago",
//     videoUrl:
//       "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
//   },
//   {
//     id: "5",
//     title: "Pro 2000 EATS Regeneration, EATS, Reg...",
//     thumbnail: "/placeholder.svg?height=180&width=320",
//     duration: "6:15",
//     author: { name: "Aravind Ravindran", id: "33291" },
//     views: 3484,
//     uploadedAt: "2 Months ago",
//     videoUrl:
//       "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
//   },
// ];

// // Default video shown in player
// const videoDetails: Video = {
//   id: "1",
//   title: "Wheel Rim run-out checking process",
//   thumbnail: "/placeholder.svg?height=180&width=320",
//   duration: "0:09",
//   author: { name: "Abhishek Adaniya", id: "42548" },
//   views: 515,
//   uploadedAt: "2 Days ago",
//   videoUrl: `${bus_body_building_guidline}`,
// };

// const ListOfVideo = () => {
//   // Selected video ID state
//   const [selectedVideo, setSelectedVideo] = useState("");

//   // Handler to set selected video
//   const handleVideoSelect = (videoId: string) => {
//     setSelectedVideo(videoId);
//     console.log(videoId);
//   };

//   return (
//     <div className="px-18 h-screen sm:px-2">
//       <div className="h-18 flex items-center sm:h-14">
//         <BreadcrumbComponent />
//       </div>
//       <div className="flex space-x-5 md:flex-col md:space-y-4">
//         {/* Sidebar with video list */}
//         <Sidebar
//           videos={videos}
//           selectedVideo={selectedVideo}
//           handleVideoSelect={handleVideoSelect}
//           isLoading={false}
//         />
//         {/* Main video player */}
//         <main className="flex-1">
//           <VideoPlayer videoDetails={videoDetails} isLoading={false} />
//         </main>
//       </div>
//     </div>
//   );
// };

// export default ListOfVideo;

import { useEffect } from "react";

//Components
import Sidebar from "./components/sidebar";
import VideoPlayer from "./components/videoplayer";

//Global Components
// import BreadcrumbComponent from "@/components/core/breadcrumb";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Typography } from "@/components/ui/typography";
import { useGetTrainingVideosMutation } from "@/redux/slice/api/training/trainingApiSlice";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/redux/store/store";
import { setSelectedVideo } from "@/redux/slice/state/training/trainingSlice";

const InteractiveTrainingVideo = () => {
  const dispatch = useDispatch();
  const { selectedVideo } = useSelector((state: RootState) => state.training);
  // Selected video ID state
  const localData = localStorage.getItem("training_params");

  const [getVideos, { data, isLoading }] = useGetTrainingVideosMutation();

  useEffect(() => {
    const fetch = async () => {
      if (localData) {
        const parsedData = JSON.parse(localData);
        const payload: any = {
          app_id: parsedData.app_id,
          model_id: parsedData.model_id,
          page: 1,
          limit: 10,
        };
        await getVideos(payload).unwrap();
      }
    };
    fetch();
  }, []);

  if (isLoading)
    return (
      <p className="flex justify-center text-muted-foreground">
        Loading videos...
      </p>
    );

  if (!data || data.total_count === 0 || data.data.length === 0) {
    return (
      <div className="flex justify-center items-center  ">
        <div className="text-muted-foreground ">
          No videos available for this model
        </div>
      </div>
    );
  }

  const videos = data?.data || [];

  if (videos.length > 0 && !selectedVideo) {
    dispatch(setSelectedVideo(videos[0]));
  }

  return (
    <div className="h-full w-full">
      {/* Mobile: Accordion Sidebar */}
      <div className="hidden md:flex mb-4 w-full">
        <Accordion className="w-full" type="single" collapsible>
          <AccordionItem value="sidebar">
            <AccordionTrigger>
              <Typography variant={"h5"}>Video List</Typography>
            </AccordionTrigger>
            <AccordionContent>
              <Sidebar videos={videos} isLoading={isLoading} />
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
      <div className="flex gap-5 w-full h-[70dvh] md:flex-col md:hidden">
        <Sidebar videos={videos} isLoading={isLoading} />
        {selectedVideo ? (
          <main className="flex-1">
            <VideoPlayer videoDetails={selectedVideo} isLoading={isLoading} />
            <div className="hidden md:flex">
              <VideoPlayer videoDetails={selectedVideo} isLoading={isLoading} />
            </div>
          </main>
        ) : (
          <div className="flex items-center justify-center h-full w-full text-muted-foreground text-center">
            No video selected
          </div>
        )}
      </div>
    </div>
  );
};

export default InteractiveTrainingVideo;
