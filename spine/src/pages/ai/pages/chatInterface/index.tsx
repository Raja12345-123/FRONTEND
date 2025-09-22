//Components
// import Options from "./components/options";
import Chat from "./components/chat";

//Redux
import { useSelector } from "react-redux";
import { RootState } from "@/redux/store/store";

const ChatInterface = () => {
  const { question } = useSelector((state: RootState) => state.ai);

  return (
    <div>
      {question ? (
        <Chat />
      ) : (
        <>
          <h1 className="text-2xl font-semibold mb-2">
            Hello, Dealer! <span className="inline-block">👋</span>
          </h1>
          <p className="text-gray-500 mb-8 md:mb-4 sm:mb-2 text-base">
            What information are you looking for?
          </p>
          {/* options grid */}
          {/* <Options /> */}
        </>
      )}
    </div>
  );
};

export default ChatInterface;
