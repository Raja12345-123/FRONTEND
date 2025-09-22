import React from "react";
import ReactDOM from "react-dom/client";

//Error Boundary
import { ErrorBoundary } from "./pages/error";
import { BrowserRouter } from "react-router-dom";

//Theme
import { ThemeProvider } from "./theme/ThemeProvider";

//Global Styles
import "./index.css";

//Main Component
import App from "./App";

//Redux
import { Provider } from "react-redux";
import { store } from "./redux/store/store";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <ErrorBoundary>
      <BrowserRouter>
        <Provider store={store}>
          <ThemeProvider>
            <App />
          </ThemeProvider>
        </Provider>
      </BrowserRouter>
    </ErrorBoundary>
  </React.StrictMode>
);
