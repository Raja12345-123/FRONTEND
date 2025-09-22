import { useEffect } from "react";

//Components
import Art from "./component/art";
import Bom from "./component/bom";
import HotspotReport from "./component/hotspotReport";

//UI components
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

//Redux
import { usePostPartsBomDetailsMutation } from "@/redux/slice/api/parts/partsApiSlice";
import {
  setArtCallouts,
  setBomCallouts,
  setBomData,
  setGlbUrl,
  setHighlightParts,
  setOperationByLevel,
  setSvgUrl,
} from "@/redux/slice/state/parts/partsSlice";
import { RootState } from "@/redux/store/store";
import { useDispatch, useSelector } from "react-redux";

const HotSpotAudit = () => {
  const dispatch = useDispatch();
  const { structure } = useSelector((state: RootState) => state.parts);
  const isHotSpotAudit = useSelector(
    (state: RootState) =>
      state.parts.operationsByLevel.assembly.isHotSpotAudit ?? false
  );
  const [postPartsBomDetails] = usePostPartsBomDetailsMutation();

  useEffect(() => {
    const fetchBomDataAndSetUrls = async () => {
      if (!structure.assembly?.assembly_name || !structure.fert?.fert_no) {
        return;
      }

      const assembly_code =
        structure.assembly.assembly_name.split("[")[0]?.trim() || "";

      try {
        const response = await postPartsBomDetails({
          fert_no: structure.fert.fert_no.toString(),
          assembly_code: assembly_code,
        }).unwrap();
        dispatch(setBomData(response.data.parts));
        dispatch(setGlbUrl(response.data.glb_url));
        dispatch(setSvgUrl(response.data.svg_url));
      } catch (error) {
        console.error("❌ Error fetching BOM data:", error);
        // Handle error in UI
      }
    };

    fetchBomDataAndSetUrls();
  }, [structure.assembly, structure.fert, dispatch, postPartsBomDetails]);

  const handleClose = () => {
    dispatch(setHighlightParts([]));
    dispatch(setBomCallouts([]));
    dispatch(setArtCallouts([]));
    dispatch(
      setOperationByLevel({
        level: "assembly",
        operation: "isHotSpotAudit",
        value: false,
      })
    );
  };

  return (
    <Dialog
      open={isHotSpotAudit}
      onOpenChange={(open) => !open && handleClose()}
    >
      <DialogContent className="!w-[85vw]">
        <DialogHeader>
          <DialogTitle>HotSpot Audit</DialogTitle>
        </DialogHeader>

        <div className="flex h-[75dvh]">
          <Art />
          <div className="w-[60%] border flex flex-col">
            <div className="border-1 h-1/2 w-full">
              <Bom />
            </div>
            <div className="border-1 h-1/2 w-full">
              <HotspotReport />
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default HotSpotAudit;
