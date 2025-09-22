// import { useEffect } from "react";

// //Routing
// import { useParams, useNavigate } from "react-router";

// //Components
// import Menu from "./components/menu";
// import Pdf from "./components/pdf";

// const ManualPdf = () => {
//   // Allowed manual categories
//   const allowedCategories = [
//     "shop-manual",
//     "writing-manual",
//     "diagnostic-manual",
//     "operator-manual",
//     "electric-circuit-manual",
//     "driver-training-manual",
//   ];
//   // Get category param
//   const { category } = useParams();
//   const navigate = useNavigate();

//   // Redirect if invalid category
//   useEffect(() => {
//     if (!category || !allowedCategories.includes(category)) {
//       navigate("/not-found", { replace: true });
//     }
//   }, [category, navigate]);

//   // Return nothing if invalid category
//   if (!category || !allowedCategories.includes(category)) {
//     return null;
//   }

//   return (
//     <div className="flex gap-5 h-[70dvh]">
//       <Menu />
//       <Pdf />
//     </div>
//   );
// };

// export default ManualPdf;

import { useEffect } from "react";

//Routing
import { useParams, useNavigate } from "react-router";

//Components
import Menu from "./components/menu";
import FileViewer from "./components/fileViewer";

const ManualPdf = () => {
  // Allowed manual categories
  const allowedCategories = [
    "shop-manual",
    "writing-manual",
    "diagnostic-manual",
    "operator-manual",
    "electric-circuit-manual",
    "driver-training-manual",
  ];
  // Get category param
  const { category } = useParams();
  const navigate = useNavigate();

  // Redirect if invalid category
  useEffect(() => {
    if (!category || !allowedCategories.includes(category)) {
      navigate("/not-found", { replace: true });
    }
  }, [category, navigate]);

  // Return nothing if invalid category
  if (!category || !allowedCategories.includes(category)) {
    return null;
  }

  return (
    <div className="flex w-full gap-5 h-[70dvh] md:flex-col md:h-auto md:gap-4">
      <Menu />
      <FileViewer />
    </div>
  );
};

export default ManualPdf;
