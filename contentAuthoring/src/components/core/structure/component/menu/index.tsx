import { useLocation } from "react-router-dom";

// UI Components
import { ContextMenu, ContextMenuTrigger } from "@/components/ui/context-menu";

// Components
// import PartsMenuContent from "@/pages/parts/pages/partsCatalog/components/menu";
import DiagnosticMenuContent from "@/pages/diagnostic/component/menu";
// import TrainingMenuContent from "@/pages/training/pages/training1/components/menu";

// Types
import {
  OperationFlags,
  OperationalLevel,
} from "@/redux/slice/state/parts/types";

interface MenuProps {
  children: React.ReactNode;
  selectedItem?: any;
  allowedOperations?: (keyof OperationFlags)[];
  enabledOperations?: (keyof OperationFlags)[];
  level?: OperationalLevel;
}

const Menu = ({
  children,
}: // selectedItem,
// allowedOperations,
// enabledOperations,
// level,
MenuProps) => {
  const { pathname } = useLocation();

  return (
    <ContextMenu>
      <ContextMenuTrigger asChild>{children}</ContextMenuTrigger>

      {/* {pathname === "/content/parts-catalog" &&
        allowedOperations &&
        enabledOperations &&
        level && (
          <PartsMenuContent
            selectedItem={selectedItem}
            allowedOperations={allowedOperations}
            enabledOperations={enabledOperations}
            level={level}
          />
        )} */}

      {/* {pathname === "/content/shop-manual" && <ServiceMenuContent />} */}
      {/* {pathname === "/content/operator-manual" && (
        <ServiceOperatorManualMenuContent />
      )} */}
      {pathname === "/content/diagnostic" && <DiagnosticMenuContent />}
      {/* {pathname === "/content/training" && <TrainingMenuContent />} */}
    </ContextMenu>
  );
};

export default Menu;
