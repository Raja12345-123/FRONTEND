//UI Components
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";

//Types
import { AlertProps } from "./types";

const Alert = ({ title, content, handleAlertContinue }: AlertProps) => {
  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button className="h-10 lg:h-9 sm:w-[48%]">{title}</Button>
      </AlertDialogTrigger>
      <AlertDialogContent className="w-[50%] md:w-[80%]">
        <AlertDialogHeader>
          <AlertDialogTitle>{content}</AlertDialogTitle> {/* Alert message */}
        </AlertDialogHeader>
        <AlertDialogFooter className="items-center flex-row justify-end">
          <AlertDialogCancel className="w-15">No</AlertDialogCancel>
          {/* Executes confirmation handler */}
          <AlertDialogAction onClick={handleAlertContinue} className="w-15">
            Yes
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default Alert;
