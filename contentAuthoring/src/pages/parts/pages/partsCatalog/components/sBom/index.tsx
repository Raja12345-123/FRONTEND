import { useState } from "react";
import { Button } from "@/components/ui/button";
import SbomModalMigration from "./component/sbomModalMigration";
import SBomModal from "./component/sBomModal";
import BcrModal from "./component/bcrModal";

const SBom = () => {
  const [isMigrationOpen, setIsMigrationOpen] = useState(false);
  const [isSbomOpen, setIsSbomOpen] = useState(false);
  const [isBcrOpen, setIsBcrOpen] = useState(false);

  return (
    <>
      <div className="flex gap-4">
        <Button className="px-4 py-5" onClick={() => setIsBcrOpen(true)}>
          BCR
        </Button>
        <Button className="px-4 py-5" onClick={() => setIsMigrationOpen(true)}>
          Migration
        </Button>
        <Button className="px-4 py-5" onClick={() => setIsSbomOpen(true)}>
          SBOM Creation
        </Button>
      </div>
      <SBomModal isOpen={isSbomOpen} onOpenChange={setIsSbomOpen} />
      <SbomModalMigration
        isOpen={isMigrationOpen}
        onClose={() => setIsMigrationOpen(false)}
      />
      <BcrModal isOpen={isBcrOpen} onOpenChange={setIsBcrOpen} />
    </>
  );
};

export default SBom;
