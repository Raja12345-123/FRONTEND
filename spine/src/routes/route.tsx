//Route Imports
import {
  AuthLayout,
  MainLayout,
  AiPagesLayout,
  PartsInternalPagesLayout,
  ServicePagesLayout,
  DiagnosticPagesLayout,
  Home,
  Login,
  SystemDesign,
  AiChatInterface,
  AiNews,
  AiPartsBulletins,
  AiSinglePartsBulletin,
  AiSettings,
  DiagnosticList,
  DiagnosticDetails,
  PartsCatalog,
  PartsAggregate,
  PartsAssembly,
  PartsFert,
  PartsArtAndBom,
  PartsServiceKits,
  ServiceShopManual,
  ServiceWarrantyManual,
  ServiceSpecialToolManual,
  ServiceBodyBuildingGuidelines,
  ServiceDiagnosticManual,
  ServiceElectricCircuitManual,
  ServiceOperatorManual,
  ServiceWritingManual,
  ServiceManual,
  WorkshopProductivityTool,
  VideoAnimatedContent,
  InteractiveTraining,
  DriverTrainingManual,
  TechnicianTrainingManual,
  InteractiveTrainingListofVideo,
  VideoAnimatedContentListofVideo,
  TrainingPagesLayout,
} from "./main";

//Routing
import { Navigate } from "react-router-dom";

//Types
import { IRoute } from "@/types/routing";

//Protected Wrapper
import { ProtectedRoutes } from "./protectedRoutes";
import { PublicRoutes } from "./publicRoutes";

//Error Boundary
import { NotFound } from "@/pages/error";
import TraininPagesLayout from "@/pages/training/layout";

export const pages: IRoute[] = [
  {
    key: "auth",
    path: "/",
    name: "Auth",
    menu: false,
    element: (
      <PublicRoutes>
        <AuthLayout />
      </PublicRoutes>
    ),
    children: [
      {
        key: "login",
        path: "/",
        name: "Login",
        menu: false,
        element: <Login />,
      },
    ],
  },

  {
    key: "main",
    path: "/",
    name: "Main",
    menu: false,
    element: (
      <ProtectedRoutes>
        <MainLayout />
      </ProtectedRoutes>
    ),
    children: [
      {
        key: "home",
        path: "/home",
        name: "Home",
        menu: true,
        element: <Home />,
      },
      {
        key: "system-design",
        path: "/system-design",
        name: "System Design",
        menu: true,
        element: <SystemDesign />,
      },
      {
        key: "ai",
        path: "/spine",
        name: "AI",
        menu: true,
        element: (
          <AiPagesLayout>
            <AiChatInterface />
          </AiPagesLayout>
        ),
      },
      {
        key: "ai",
        path: "/spine/news",
        name: "AI",
        menu: true,
        element: (
          <AiPagesLayout>
            <AiNews />
          </AiPagesLayout>
        ),
      },
      {
        key: "ai",
        path: "/spine/parts-bulletins",
        name: "AI",
        menu: true,
        element: (
          <AiPagesLayout>
            <AiPartsBulletins />
          </AiPagesLayout>
        ),
      },
      {
        key: "ai",
        path: "/spine/parts-bulletin/:id",
        name: "AI",
        menu: true,
        element: (
          <AiPagesLayout>
            <AiSinglePartsBulletin />
          </AiPagesLayout>
        ),
      },
      {
        key: "ai",
        path: "/spine/settings",
        name: "AI",
        menu: true,
        element: (
          <AiPagesLayout>
            <AiSettings />
          </AiPagesLayout>
        ),
      },
      {
        key: "diagnostic",
        path: "/diagnostic",
        name: "diagnostic",
        menu: true,
        element: (
          <DiagnosticPagesLayout>
            <DiagnosticList />
          </DiagnosticPagesLayout>
        ),
      },
      {
        key: "diagnosticDetails",
        path: "/diagnostic/:id",
        name: "diagnosticDetails",
        menu: true,
        element: (
          <DiagnosticPagesLayout>
            <DiagnosticDetails />
          </DiagnosticPagesLayout>
        ),
      },
      {
        key: "partsCatalog",
        path: "/parts",
        name: "partsCatalog",
        menu: true,
        element: <PartsCatalog />,
      },
      {
        key: "serviceKits",
        path: "/service-kits",
        name: "serviceKits",
        menu: true,
        element: <PartsServiceKits />,
      },
      {
        key: "partsAggregate",
        path: "/parts/aggregate",
        name: "partsAggregate",
        menu: true,
        element: (
          <PartsInternalPagesLayout>
            <PartsAggregate />
          </PartsInternalPagesLayout>
        ),
      },
      {
        key: "partsAssembly",
        path: "/parts/assembly",
        name: "partsAssembly",
        menu: true,
        element: (
          <PartsInternalPagesLayout>
            <PartsAssembly />
          </PartsInternalPagesLayout>
        ),
      },
      {
        key: "partsFert",
        path: "/parts/advance-search-result",
        name: "partsFert",
        menu: true,
        element: (
          <PartsInternalPagesLayout>
            <PartsFert />
          </PartsInternalPagesLayout>
        ),
      },
      {
        key: "artAndBom",
        path: `/parts/bom`,
        name: "artAndBom",
        menu: true,
        element: (
          <PartsInternalPagesLayout>
            <PartsArtAndBom />
          </PartsInternalPagesLayout>
        ),
      },
      {
        key: "serviceShopManual",
        path: "/shop-manual",
        name: "serviceShopManual",
        menu: true,
        element: (
          <ServicePagesLayout>
            <ServiceShopManual />
          </ServicePagesLayout>
        ),
      },
      {
        key: "serviceWarrantyManual",
        path: "/warranty-manual",
        name: "serviceWarrantyManual",
        menu: true,
        element: (
          <ServicePagesLayout>
            <ServiceWarrantyManual />
          </ServicePagesLayout>
        ),
      },
      {
        key: "serviceSpecialToolManual",
        path: "/special-tool-manual",
        name: "serviceSpecialToolManual",
        menu: true,
        element: (      
             <ServicePagesLayout>
                <ServiceSpecialToolManual />
              </ServicePagesLayout>
        ),
      },
       {
          key: "serviceBodyBuildingGuidelines",
          path: "/Body-Building-Guidelines",
          name: "serviceBodyBuildingGuidelines",
          menu: true,
          element: (     
               <ServicePagesLayout>
                  <ServiceBodyBuildingGuidelines />
              </ServicePagesLayout>
       ),
      },
      {
        key: "serviceWritingManual",
        path: "/writing-manual",
        name: "serviceWritingManual",
        menu: true,
        element: (
          <ServicePagesLayout>
            <ServiceWritingManual />
          </ServicePagesLayout>
        ),
      },
      {
        key: "serviceDiagnosticManual",
        path: "/diagnostic-manual",
        name: "serviceDiagnosticManual",
        menu: true,
        element: (
          <ServicePagesLayout>
            <ServiceDiagnosticManual />
          </ServicePagesLayout>
        ),
      },

      {
        key: "serviceElectricCircuitManual",
        path: "/electric-circuit-manual",
        name: "serviceElectricCircuitManual",
        menu: true,
        element: (
          <ServicePagesLayout>
            <ServiceElectricCircuitManual />
          </ServicePagesLayout>
        ),
      },
      {
        key: "serviceOperatorManual",
        path: "/operator-manual",
        name: "serviceOperatorManual",
        menu: true,
        element: (
          <ServicePagesLayout>
            <ServiceOperatorManual />
          </ServicePagesLayout>
        ),
      },
      {
        key: "serviceManualPdf",
        path: ":category/manual",
        name: "serviceManualPdf",
        menu: false,
        element: (
          <ServicePagesLayout>
            <ServiceManual />
          </ServicePagesLayout>
        ),
      },
      {
        key: "workshopProductivityTool",
        path: "/workshop-productivity-tool",
        name: "workshopProductivityTool",
        menu: true,
        element: (
          <ServicePagesLayout>
            <WorkshopProductivityTool />
          </ServicePagesLayout>
        ),
      },
      {
        key: "videoAnimatedContent",
        path: "/video-animated-content",
        name: "videoAnimatedContent",
        menu: true,

        element: (
          <TrainingPagesLayout>
            <VideoAnimatedContent />,
          </TrainingPagesLayout>
        ),
      },
      {
        key: "interactiveTrainingVideo",
        path: "/animated-content-video",
        name: "interactiveTrainingVideo",
        menu: true,
        element: <VideoAnimatedContentListofVideo />,
      },
      {
        key: "notfound",
        path: "/not-found",
        name: "Not Found",
        menu: false,
        element: <NotFound />,
      },
      {
        key: "interactiveTraining",
        path: "/interactive-training",
        name: "interactiveTraining",
        menu: true,

        element: (
          <TraininPagesLayout>
            <InteractiveTraining />,
          </TraininPagesLayout>
        ),
      },
      {
        key: "interactiveTrainingVideo",
        path: "/interactive-training-video",
        name: "interactiveTrainingVideo",
        menu: true,
        element: (
          <TrainingPagesLayout>
            <InteractiveTrainingListofVideo />
          </TrainingPagesLayout>
        ),
      },
      {
        key: "interactiveTrainingVideo",
        path: "/interactive-training-video",
        name: "interactiveTrainingVideo",
        menu: true,
        element: (
          <TrainingPagesLayout>
            <InteractiveTrainingListofVideo />
          </TrainingPagesLayout>
        ),
      },
      {
        key: "/DriverTrainingManual",
        path: "/Driver-Training-Manual",
        name: "/DriverTrainingManual",
        menu: true,
        element: (
          <TrainingPagesLayout>
            <DriverTrainingManual />
          </TrainingPagesLayout>
        ),
      },
      {
        key: "TechnicianTrainingManual",
        path: "/Technician-Training-Manual",
        name: "TechnicianTrainingManual",
        menu: true,
        element: (
          <TrainingPagesLayout>
            <TechnicianTrainingManual />
          </TrainingPagesLayout>
        ),
      },


      {
        key: "notfound",
        path: "*",
        name: "Not Found",
        menu: false,
        element: <Navigate to="/not-found" replace />,
      },
    ],
  },
];
