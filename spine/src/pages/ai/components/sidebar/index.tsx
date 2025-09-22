//Components
import ChatHistory from "./components/chatHistory";
import Links from "./components/links";

const Sidebar = () => {
  return (
    <aside className="h-full w-full bg-accent p-4 lg:p-3 sm:p-2 pt-8 lg:pt-6 sm:pt-2 flex flex-col gap-5 lg:gap-10 md:gap-5">
      <Links />
      <ChatHistory />
    </aside>
  );
};

export default Sidebar;
