import { useEffect, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { useSelector } from "react-redux";
import { RootState } from "@/redux/store/store";

const Chat = () => {
  const chatHistory = useSelector((state: RootState) => state.ai.chatHistory);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const [videoData, setVideoData] = useState<{
    url: string;
    startTime: number;
    endTime: number;
  } | null>(null);

  // Regex pattern to extract video metadata
  const extractVideoData = (text: string) => {
    const match = text.match(/\{.*\}$/s);
    if (match) {
      let dictStr = match[0]
        .replace(/'/g, '"')
        .replace(/\bTrue\b/g, "true")
        .replace(/\bFalse\b/g, "false");
      const dictJson = JSON.parse(dictStr);
      const { signed_url, start_time, end_time } = dictJson;
      const toSeconds = (time: string) => {
        const [h, m, s] = time.split(":").map(Number);
        return h * 3600 + m * 60 + s;
      };

      return {
        url: signed_url,
        startTime: toSeconds(start_time),
        endTime: toSeconds(end_time),
      };
    }
    return null;
  };

  useEffect(() => {
    const last = chatHistory[chatHistory.length - 1];
    if (!last || last.type !== "ai") return;

    setVideoData(null);

    if (last.video) {
      const extracted = extractVideoData(last.content);
      if (extracted) setVideoData(extracted);
    }
  }, [chatHistory]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatHistory, videoData]);

  return (
    <div className="flex flex-col gap-4 p-4 bg-white rounded-md">
      {chatHistory.map((msg, idx) => {
        const currentVideoData = extractVideoData(msg.content) || null;

        return (
          <div
            key={idx}
            className={`flex ${
              msg.type === "user" ? "justify-end" : "justify-start"
            }`}
          >
            <div
              className={`${
                msg.type === "user"
                  ? "bg-accent rounded-br-none"
                  : "bg-gray-200 rounded-bl-none"
              } px-4 py-2 rounded-lg max-w-[70%] text-sm prose prose-sm prose-code:font-mono overflow-x-auto overflow-y-hidden`}
            >
              {currentVideoData ? (
                <div className="mt-3">
                  <video
                    src={currentVideoData.url}
                    controls
                    style={{ maxWidth: "100%", borderRadius: "8px" }}
                    onLoadedMetadata={(e) => {
                      const vid = e.currentTarget;
                      vid.currentTime = currentVideoData.startTime;
                    }}
                    onTimeUpdate={(e) => {
                      const vid = e.currentTarget;
                      if (vid.currentTime >= currentVideoData.endTime) {
                        vid.pause();
                      }
                    }}
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    Playing from {currentVideoData.startTime}s to{" "}
                    {currentVideoData.endTime}s
                  </p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <ReactMarkdown remarkPlugins={[remarkGfm]}>
                    {msg.content}
                  </ReactMarkdown>
                </div>
              )}
            </div>
          </div>
        );
      })}
      <div ref={chatEndRef} />
    </div>
  );
};

export default Chat;
