// //Components
// import VideoCard from "../videoCard/index";
// import VideoModal from "../videoModal/index";

// //UI Components
// import { Skeleton } from "@/components/ui/skeleton";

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

// // Static video data array
// const videos: Video[] = [
//   {
//     id: "1",
//     title: "Wheel Rim run-out checking process",
//     thumbnail: "/placeholder.svg?height=180&width=320",
//     duration: "2:53",
//     author: {
//       name: "Abhishek Adaniya",
//       id: "42548",
//     },
//     views: 515,
//     uploadedAt: "2 Days ago",
//     videoUrl:
//       "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
//   },
//   {
//     id: "1",
//     title: "Wheel Rim run-out checking process",
//     thumbnail: "/placeholder.svg?height=180&width=320",
//     duration: "2:53",
//     author: {
//       name: "Abhishek Adaniya",
//       id: "42548",
//     },
//     views: 515,
//     uploadedAt: "2 Days ago",
//     videoUrl:
//       "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
//   },
//   {
//     id: "1",
//     title: "Wheel Rim run-out checking process",
//     thumbnail: "/placeholder.svg?height=180&width=320",
//     duration: "2:53",
//     author: {
//       name: "Abhishek Adaniya",
//       id: "42548",
//     },
//     views: 515,
//     uploadedAt: "2 Days ago",
//     videoUrl:
//       "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
//   },
//   {
//     id: "1",
//     title: "Wheel Rim run-out checking process",
//     thumbnail: "/placeholder.svg?height=180&width=320",
//     duration: "2:53",
//     author: {
//       name: "Abhishek Adaniya",
//       id: "42548",
//     },
//     views: 515,
//     uploadedAt: "2 Days ago",
//     videoUrl:
//       "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
//   },
//   {
//     id: "1",
//     title: "Wheel Rim run-out checking process",
//     thumbnail: "/placeholder.svg?height=180&width=320",
//     duration: "2:53",
//     author: {
//       name: "Abhishek Adaniya",
//       id: "42548",
//     },
//     views: 515,
//     uploadedAt: "2 Days ago",
//     videoUrl:
//       "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
//   },
//   {
//     id: "1",
//     title: "Wheel Rim run-out checking process",
//     thumbnail: "/placeholder.svg?height=180&width=320",
//     duration: "2:53",
//     author: {
//       name: "Abhishek Adaniya",
//       id: "42548",
//     },
//     views: 515,
//     uploadedAt: "2 Days ago",
//     videoUrl:
//       "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
//   },
//   {
//     id: "1",
//     title: "Wheel Rim run-out checking process",
//     thumbnail: "/placeholder.svg?height=180&width=320",
//     duration: "2:53",
//     author: {
//       name: "Abhishek Adaniya",
//       id: "42548",
//     },
//     views: 515,
//     uploadedAt: "2 Days ago",
//     videoUrl:
//       "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
//   },
//   {
//     id: "1",
//     title: "Wheel Rim run-out checking process",
//     thumbnail: "/placeholder.svg?height=180&width=320",
//     duration: "2:53",
//     author: {
//       name: "Abhishek Adaniya",
//       id: "42548",
//     },
//     views: 515,
//     uploadedAt: "2 Days ago",
//     videoUrl:
//       "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
//   },
//   {
//     id: "1",
//     title: "Wheel Rim run-out checking process",
//     thumbnail: "/placeholder.svg?height=180&width=320",
//     duration: "2:53",
//     author: {
//       name: "Abhishek Adaniya",
//       id: "42548",
//     },
//     views: 515,
//     uploadedAt: "2 Days ago",
//     videoUrl:
//       "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
//   },
//     {
//     id: "1",
//     title: "Wheel Rim run-out checking process",
//     thumbnail: "/placeholder.svg?height=180&width=320",
//     duration: "2:53",
//     author: {
//       name: "Abhishek Adaniya",
//       id: "42548",
//     },
//     views: 515,
//     uploadedAt: "2 Days ago",
//     videoUrl:
//       "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
//   },
//     {
//     id: "1",
//     title: "Wheel Rim run-out checking process",
//     thumbnail: "/placeholder.svg?height=180&width=320",
//     duration: "2:53",
//     author: {
//       name: "Abhishek Adaniya",
//       id: "42548",
//     },
//     views: 515,
//     uploadedAt: "2 Days ago",
//     videoUrl:
//       "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
//   },
//     {
//     id: "1",
//     title: "Wheel Rim run-out checking process",
//     thumbnail: "/placeholder.svg?height=180&width=320",
//     duration: "2:53",
//     author: {
//       name: "Abhishek Adaniya",
//       id: "42548",
//     },
//     views: 515,
//     uploadedAt: "2 Days ago",
//     videoUrl:
//       "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
//   },
//     {
//     id: "1",
//     title: "Wheel Rim run-out checking process",
//     thumbnail: "/placeholder.svg?height=180&width=320",
//     duration: "2:53",
//     author: {
//       name: "Abhishek Adaniya",
//       id: "42548",
//     },
//     views: 515,
//     uploadedAt: "2 Days ago",
//     videoUrl:
//       "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
//   },
// ];

// const VideoLibrary = () => {
//   return (
//     <div className="flex-1 h-[85vh] flex flex-col md:flex-row gap-6 overflow-scroll">
//       {/* Video grid container */}
//       <div className="flex-1">
//         {/* Loading skeleton UI (disabled) */}
//         {false ? (
//           <div className="grid grid-cols-3 gap-3 md:grid-cols-2 sm:grid-cols-1">
//             {Array(6)
//               .fill(0)
//               .map((_, i) => (
//                 <div key={i} className="space-y-2">
//                   <Skeleton className="h-[180px] w-full rounded-md" />
//                   <Skeleton className="h-4 w-3/4" />
//                   <Skeleton className="h-3 w-1/2" />
//                   <div className="flex justify-between">
//                     <Skeleton className="h-3 w-1/4" />
//                     <Skeleton className="h-3 w-1/4" />
//                   </div>
//                 </div>
//               ))}
//           </div>
//         ) : videos && videos.length > 0 ? (
//           // Render video cards
//           <div className="grid grid-cols-3 gap-2 lg:grid-cols-2 sm:grid-cols-1">
//             {videos.map((video) => (
//               <VideoCard key={video.id} video={video} />
//             ))}
//           </div>
//         ) : (
//           // No videos found message
//           <div className="flex items-center justify-center h-[400px]">
//             <p className="text-gray-500">No videos found</p>
//           </div>
//         )}
//       </div>

//       {/* Video modal for playback */}
//       <VideoModal />
//     </div>
//   );
// };

// export default VideoLibrary;

//Components
import { useEffect } from "react";
import VideoCard from "../videoCard/index";
import VideoModal from "../videoModal/index";

//UI Components
import { Skeleton } from "@/components/ui/skeleton";
import { useSelector } from "react-redux";
import { RootState } from "@/redux/store/store";
import { useGetTrainingVideosMutation } from "@/redux/slice/api/training/trainingApiSlice";

const VideoLibrary = () => {
  const { topic_id, search_term } = useSelector(
    (state: RootState) => state.training
  );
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

        if (topic_id && Number(topic_id) !== 0) {
          payload.topic_id = Number(topic_id);
        }

        if (search_term?.trim()) {
          payload.search_term = search_term.trim();
        }

        await getVideos(payload).unwrap();
      }
    };
    fetch();
  }, [topic_id, search_term]);

  const videos = data?.data || [];

  return (
    <div className="flex-1  h-[85vh] overflow-y-auto">
      {/* Video grid container */}
      <div className="flex-1">
        {/* Loading skeleton UI (disabled) */}
        {isLoading ? (
          <div className="grid grid-cols-3 gap-4 md:grid-cols-2 sm:grid-cols-1">
            {Array(6)
              .fill(0)
              .map((_, i) => (
                <div key={i} className="space-y-2">
                  <Skeleton className="h-[180px] w-full rounded-md" />
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-3 w-1/2" />
                  <div className="flex justify-between">
                    <Skeleton className="h-3 w-1/4" />
                    <Skeleton className="h-3 w-1/4" />
                  </div>
                </div>
              ))}
          </div>
        ) : videos && videos.length > 0 ? (
          <div className="grid grid-cols-4 gap-4 lg:gap-3 lg:grid-cols-2 sm:grid-cols-1 sm:gap-2">
            {videos.map((video: any, index: Number) => (
              <VideoCard
                key={`${video.content_title}-${index}`}
                video={video}
              />
            ))}
          </div>
        ) : (
          <div className="flex items-center justify-center h-[300px] sm:h-[200px]">
            <p className="text-gray-500">No videos available for this model</p>
          </div>
        )}
      </div>

      {/* Video modal */}
      <VideoModal />
    </div>
  );
};

export default VideoLibrary;
