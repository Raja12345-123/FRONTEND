//UI Components
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

//Components
import FeedbackForm from "../feedbackForm";
import Table from "../table";

//Types
interface ModalProps {
  title: string;
  isForm: boolean;
  component: React.ReactElement;
  data?: any[];
}

const Modal = ({ component, title, isForm, data }: ModalProps) => {
  return (
    <Dialog>
      {/* Trigger for modal */}
      <DialogTrigger asChild>{component}</DialogTrigger>

      {/* Modal content wrapper */}
      <DialogContent
        className={`${
          isForm
            ? "!w-[40vw] md:!w-[80vw] sm:!w-[90vw]"
            : "!w-[70dvw] md:!w-[80vw] sm:!w-[90vw]"
        }  !max-w-none`}
      >
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
        </DialogHeader>

        {/* Conditional content */}
        {isForm ? <FeedbackForm /> : <Table title={title} data={data} />}
      </DialogContent>
    </Dialog>
  );
};

export default Modal;
