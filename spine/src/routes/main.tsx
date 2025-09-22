import { lazy } from "react";

//Layouts
export const AuthLayout = lazy(() => import("@/pages/auth/layout"));
export const MainLayout = lazy(() => import("@/pages/Mainlayout"));
export const AiPagesLayout = lazy(() => import("@/pages/ai/layout"));
export const PartsInternalPagesLayout = lazy(
  () => import("@/pages/parts/internalPages/layout")
);
export const ServicePagesLayout = lazy(() => import("@/pages/service/layout"));
export const DiagnosticPagesLayout = lazy(
  () => import("@/pages/diagnostic/layout")
);
export const TrainingPagesLayout = lazy(
  () => import("@/pages/training/layout/index")
);

//Pages
export const Home = lazy(() => import("@/pages/home"));
export const SystemDesign = lazy(() => import("@/pages/system-design"));

//Auth Pages
export const Login = lazy(() => import("@/pages/auth/pages/login/index"));

//AI Pages
export const AiChatInterface = lazy(
  () => import("@/pages/ai/pages/chatInterface")
);
export const AiSettings = lazy(() => import("@/pages/ai/pages/settings"));
export const AiNews = lazy(() => import("@/pages/ai/pages/news"));
export const AiPartsBulletins = lazy(
  () => import("@/pages/ai/pages/partBulletins/partBulletinList")
);
export const AiSinglePartsBulletin = lazy(
  () => import("@/pages/ai/pages/partBulletins/singlePartBulletin")
);

//Service Pages
export const ServiceShopManual = lazy(
  () => import("@/pages/service/pages/dropdownPages/shopManual")
);
export const ServiceWarrantyManual = lazy(
  () => import("@/pages/service/pages/dropdownPages/WarrantyManual")
);
export const ServiceSpecialToolManual = lazy(
  () => import("@/pages/service/pages/dropdownPages/SpecialToolManual")
);
export const ServiceBodyBuildingGuidelines = lazy(
  () => import("@/pages/service/pages/dropdownPages/BodyBuildingGuidelines")
);

export const ServiceWritingManual = lazy(
  () => import("@/pages/service/pages/dropdownPages/writingManual")
);
export const ServiceDiagnosticManual = lazy(
  () => import("@/pages/service/pages/dropdownPages/diagnosticManual")
);
export const ServiceOperatorManual = lazy(
  () => import("@/pages/service/pages/dropdownPages/operatorManual")
);
export const ServiceElectricCircuitManual = lazy(
  () => import("@/pages/service/pages/dropdownPages/electricCircuitManual")
);
export const ServiceDriverTrainingManual = lazy(
  () => import("@/pages/service/pages/dropdownPages/driverTrainingManual")
);
export const WorkshopProductivityTool = lazy(
  () => import("@/pages/service/pages/dropdownPages/workshopProductivityTool")
);
export const ServiceManual = lazy(
  () => import("@/pages/service/pages/internalPages/manual")
);

//Parts Pages
export const PartsCatalog = lazy(
  () => import("@/pages/parts/dropdownPages/partsCatalog")
);
export const PartsAggregate = lazy(
  () => import("@/pages/parts/internalPages/pages/partsAggregate")
);
export const PartsAssembly = lazy(
  () => import("@/pages/parts/internalPages/pages/partsAssembly")
);
export const PartsFert = lazy(
  () => import("@/pages/parts/internalPages/pages/partsFert/index")
);
export const PartsArtAndBom = lazy(
  () => import("@/pages/parts/internalPages/pages/artAndBom")
);
export const PartsServiceKits = lazy(
  () => import("@/pages/parts/dropdownPages/serviceKits")
);

//Training pages
export const VideoAnimatedContent = lazy(
  () => import("@/pages/training/pages/dropdownPages/videoAnimatedContent")
);
export const VideoAnimatedContentListofVideo = lazy(
  () =>
    import("@/pages/training/pages/internalPages/pages/videoAnimatedContent")
);
export const InteractiveTraining = lazy(
  () => import("@/pages/training/pages/dropdownPages/interactiveTraining/index")
);
export const InteractiveTrainingListofVideo = lazy(
  () =>
    import(
      "@/pages/training/pages/internalPages/pages/interactivetrainingvideo/index"
    )
);
export const DriverTrainingManual= lazy(
  () =>
    import(
      "@/pages/training/pages/internalPages/pages/DriverTrainingManual/index"
    )
);
export const TechnicianTrainingManual= lazy(
  () =>
    import(
      "@/pages/training/pages/internalPages/pages/TechnicianTrainingManual/index"
    )
);


//Diagnostic Pages
export const DiagnosticList = lazy(
  () => import("@/pages/diagnostic/pages/diagnosticList")
);
export const DiagnosticDetails = lazy(
  () => import("@/pages/diagnostic/pages/diagnosticDetails")
);
