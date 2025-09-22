import { Suspense } from "react";

//Fallback
import PageLoader from "./components/core/loader/pageLoader";

//Routing
import { AppRoutes } from "./routes";

//Alert
import { Toaster } from "react-hot-toast";

const App = () => {
  return (
    <Suspense fallback={<PageLoader />}>
      <AppRoutes />
      <Toaster />
    </Suspense>
  );
};

export default App;
