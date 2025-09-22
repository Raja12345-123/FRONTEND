// import { useEffect, useState } from "react";

// //Routing
// import { useNavigate } from "react-router-dom";

// //Icons
// import { Paperclip, Send, X } from "lucide-react";

// //UI COmponents
// import { Button } from "@/components/ui/button";

// //Components
// import FileParser from "./components/fileParser";
// import Mic from "./components/mic";

// //Redux
// import { useSelector, useDispatch } from "react-redux";
// import { setQuestion } from "@/redux/slice/state/ai/aiSlice";
// import { RootState } from "@/redux/store/store";

// const UserInput = () => {
//   const navigate = useNavigate();
//   const dispatch = useDispatch();
//   const { speechToText } = useSelector((state: RootState) => state.ai);

//   const [files, setFiles] = useState<
//     { name: string; type: string; size: number; url: string }[]
//   >([]);
//   const [input, setInput] = useState<string>("");

//   // Inject speech-to-text value into input field
//   useEffect(() => {
//     const debounce = setTimeout(() => {
//       if (speechToText) setInput(speechToText);
//     }, 300); // waits 300ms

//     return () => clearTimeout(debounce);
//   }, [speechToText]);

//   const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const file = e.target.files?.[0];
//     if (file) {
//       const reader = new FileReader();
//       reader.onload = () => {
//         setFiles((prev) => [
//           ...prev,
//           {
//             name: file.name,
//             type: file.type,
//             size: file.size,
//             url: reader.result as string,
//           },
//         ]);
//       };
//       reader.readAsDataURL(file);
//     }
//   };

//   const handleFileRemove = (url: string) => {
//     setFiles((prev) => prev.filter((file) => file.url !== url));
//   };

//   const handleSubmit = () => {
//     if (input.trim()) {
//       dispatch(setQuestion(input));
//       setInput("");
//       navigate("/spine");
//     }
//   };

//   return (
//     <div className="flex flex-col gap-2 shadow-sm rounded-md bg-[#F8FAFC] p-2 sm:py-1">
//       {/* Uploaded Files */}
//       {files.length > 0 && (
//         <div className="flex gap-3 mb-1 flex-wrap">
//           {files.map((file) => (
//             <div key={file.url} className="relative group">
//               <X
//                 size={15}
//                 className="absolute top-1 right-1 z-30 bg-primary rounded-full p-[2px] text-white opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
//                 onClick={() => handleFileRemove(file.url)}
//               />
//               <FileParser {...file} />
//             </div>
//           ))}
//         </div>
//       )}

//       {/* Input Textarea */}
//       <textarea
//         placeholder="Type here to chat with SPINE AI Assist..."
//         className="w-full h-20 md:h-15 resize-none shadow-none bg-[#F8FAFC] outline-none border rounded-md focus:ring-0 p-2 sm:py-1"
//         value={input}
//         onChange={(e) => setInput(e.target.value)}
//         onKeyDown={(e) => {
//           if (e.key === "Enter" && !e.shiftKey) {
//             e.preventDefault(); // Prevent newline
//             handleSubmit();
//           }
//         }}
//       />

//       {/* Action Buttons */}
//       <div className="flex justify-between items-center gap-2">
//         <div className="flex gap-2 sm:gap-1">
//           <Button variant="ghost" asChild className="cursor-pointer">
//             <label>
//               <input
//                 type="file"
//                 className="hidden"
//                 onChange={handleFileChange}
//               />
//               <Paperclip size={32} className="text-secondary-foreground" />
//             </label>
//           </Button>
//           <Mic onTextResult={(result) => console.log(result)} />
//         </div>
//         <Button className="p-4 sm:!p-3" onClick={handleSubmit}>
//           <Send size={32} />
//         </Button>
//       </div>
//     </div>
//   );
// };

// export default UserInput;

import { useEffect, useState } from "react";

//Routing
import { useNavigate } from "react-router-dom";

//Icons
import { Paperclip, Send, X } from "lucide-react";

//UI COmponents
import { Button } from "@/components/ui/button";

//Components
import FileParser from "./components/fileParser";
import Mic from "./components/mic";

//Redux
import { useSelector, useDispatch } from "react-redux";
import {
  setQuestion,
  setResponse,
  addChatMessage,
} from "@/redux/slice/state/ai/aiSlice";
import { RootState } from "@/redux/store/store";

const UserInput = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { speechToText } = useSelector((state: RootState) => state.ai);

  const [files, setFiles] = useState<
    { name: string; type: string; size: number; url: string }[]
  >([]);
  const [input, setInput] = useState<string>("");

  // Inject speech-to-text value into input field
  useEffect(() => {
    const debounce = setTimeout(() => {
      if (speechToText) setInput(speechToText);
    }, 300); // waits 300ms

    return () => clearTimeout(debounce);
  }, [speechToText]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setFiles((prev) => [
          ...prev,
          {
            name: file.name,
            type: file.type,
            size: file.size,
            url: reader.result as string,
          },
        ]);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleFileRemove = (url: string) => {
    setFiles((prev) => prev.filter((file) => file.url !== url));
  };

  // const handleSubmit = () => {
  //   if (input.trim()) {
  //     dispatch(setQuestion(input));
  //     setInput("");
  //     navigate("/spine");
  //   }
  // };
  // const handleSubmit = async () => {
  //   const query = input.trim();
  //   if (!query) return;

  //   try {
  //     dispatch(setQuestion(query));
  //     dispatch(setResponse(""));
  //     dispatch(addChatMessage({ type: "user", content: query })); // ✅ Save user msg
  //     setInput("");

  //     const res = await fetch("https://spineqa.vecv.net/ai-service/query", {
  //       method: "POST",
  //       headers: { "Content-Type": "application/json" },
  //       body: JSON.stringify({ query, user_id: "56" }),
  //     });

  //     if (!res.ok) throw new Error(`Error ${res.status}`);
  //     const data = await res.json();

  //     dispatch(setResponse(data.response));
  //     dispatch(addChatMessage({ type: "ai", content: data.response })); // ✅ Save AI msg

  //     navigate("/spine", { state: { aiResponse: data.response } });
  //   } catch (err) {
  //     console.error("❌ Failed to fetch AI response:", err);
  //     dispatch(setResponse("Something went wrong."));
  //     dispatch(
  //       addChatMessage({ type: "ai", content: "Something went wrong." })
  //     );
  //   }
  // };

  const handleSubmit = async () => {
    const query = input.trim();
    if (!query) return;

    try {
      dispatch(setQuestion(query));
      dispatch(setResponse(""));
      dispatch(
        addChatMessage({
          type: "user",
          content: query,
          video: false,
        })
      );
      setInput("");

      const res = await fetch("https://spineqa.vecv.net/ai-service/query", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query, user_id: "56" }),
      });

      if (!res.ok) throw new Error(`Error ${res.status}`);
      const data = await res.json();

      dispatch(setResponse(data.response));

      const isVideo =
        data.classification === "Video_RAG" && data.session_complete === true;

      if (isVideo) {
        // Extract JSON-like object from the response string
        const match = data.response.match(/\{.*\}$/s);
        if (match) {
          const dictStr = match[0]
            .replace(/'/g, '"')
            .replace(/\bTrue\b/g, "true")
            .replace(/\bFalse\b/g, "false");
          const dictJson = JSON.parse(dictStr);

          const videoDetails = {
            url: dictJson.signed_url,
            start_time: dictJson.start_time,
            end_time: dictJson.end_time,
          };

          // Save AI + video in chat history

          if (dictJson.index_deployed === true) {
            dispatch(
              addChatMessage({
                type: "ai",
                content: data.response,
                video: true,
              })
            );
          }

          // Navigate with video
          navigate("/spine", {
            state: {
              aiResponse: data.response,
              video: videoDetails,
            },
          });
          return;
        }
      }

      // Default: just text
      dispatch(
        addChatMessage({
          type: "ai",
          content: data.response,
          video: false,
        })
      );
      navigate("/spine", { state: { aiResponse: data.response } });
    } catch (err) {
      console.error("❌ Failed to fetch AI response:", err);
      dispatch(setResponse("Something went wrong."));
      dispatch(
        addChatMessage({
          type: "ai",
          content: "Something went wrong.",
          video: false,
        })
      );
    }

    //   dispatch(addChatMessage({ type: "ai", content: data.response }));

    //   // // Check if video data exists
    //   // const videoPattern =
    //   //   /index_deployed['"]?\s*:\strue[\s\S]?signed_url['"]?\s*:\s*['"]([^'"]+)['"][\s\S]?start_time['"]?\s:\s*['"]([^'"]+)['"][\s\S]?end_time['"]?\s:\s*['"]([^'"]+)['"]/i;

    //   // const isVideoRAG =
    //   //   data.classification === "Video_RAG" && videoPattern.test(data.response);

    //   const isVideoRAG =
    //     data.classification === "Video_RAG" && data.session_complete === true;

    //   // if (isVideoRAG) {
    //   //   const match = data.response.match(videoPattern);
    //   //   if (match) {
    //   //     const [, signedUrl, startTime, endTime] = match;
    //   //     navigate("/spine", {
    //   //       state: {
    //   //         aiResponse: data.response,
    //   //         video: {
    //   //           url: signedUrl,
    //   //           startTime,
    //   //           endTime,
    //   //         },
    //   //       },
    //   //     });
    //   //     return;
    //   //   }
    //   // }

    //   if (isVideoRAG) {
    //     const match = data.response.match(/\{.*\}$/s);
    //     if (match) {
    //       let dictStr = match[0]
    //         .replace(/'/g, '"') // Replace single quotes with double quotes
    //         .replace(/\bTrue\b/g, "true") // Replace Python True with JS true
    //         .replace(/\bFalse\b/g, "false"); // Replace Python False with JS false
    //       const dictJson = JSON.parse(dictStr);
    //       const { signed_url, start_time, end_time } = dictJson;
    //       navigate("/spine", {
    //         state: {
    //           aiResponse: data.response,
    //           video: {
    //             url: signed_url,
    //             start_time,
    //             end_time,
    //           },
    //         },
    //       });
    //       return;
    //     }
    //   }

    //   // Fallback: regular response
    //   navigate("/spine", { state: { aiResponse: data.response } });
    // } catch (err) {
    //   console.error("❌ Failed to fetch AI response:", err);
    //   dispatch(setResponse("Something went wrong."));
    //   dispatch(
    //     addChatMessage({ type: "ai", content: "Something went wrong." })
    //   );
    // }
  };
  return (
    <div className="flex flex-col gap-2 shadow-sm rounded-md bg-[#F8FAFC] p-2 sm:py-1">
      {/* Uploaded Files */}
      {files.length > 0 && (
        <div className="flex gap-3 mb-1 flex-wrap">
          {files.map((file) => (
            <div key={file.url} className="relative group">
              <X
                size={15}
                className="absolute top-1 right-1 z-30 bg-primary rounded-full p-[2px] text-white opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                onClick={() => handleFileRemove(file.url)}
              />
              <FileParser {...file} />
            </div>
          ))}
        </div>
      )}

      {/* Input Textarea */}
      <textarea
        placeholder="Type here to chat with SPINE AI Assist..."
        className="w-full h-20 md:h-15 resize-none shadow-none bg-[#F8FAFC] outline-none border rounded-md focus:ring-0 p-2 sm:py-1"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault(); // Prevent newline
            handleSubmit();
          }
        }}
      />

      {/* Action Buttons */}
      <div className="flex justify-between items-center gap-2">
        <div className="flex gap-2 sm:gap-1">
          <Button variant="ghost" asChild className="cursor-pointer">
            <label>
              <input
                type="file"
                className="hidden"
                onChange={handleFileChange}
              />
              <Paperclip size={32} className="text-secondary-foreground" />
            </label>
          </Button>
          <Mic onTextResult={(result) => console.log(result)} />
        </div>
        <Button className="p-4 sm:!p-3" onClick={handleSubmit}>
          <Send size={32} />
        </Button>
      </div>
    </div>
  );
};

export default UserInput;
