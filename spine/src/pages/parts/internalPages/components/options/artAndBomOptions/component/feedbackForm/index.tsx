import { useRef } from "react";

//Alert
import toast from "react-hot-toast";

//Routing
import { useParams } from "react-router-dom";

//Form
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

// UI Components
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { DialogClose } from "@/components/ui/dialog";

//Redux
import { usePostPartsFeedbackMutation } from "@/redux/slice/api/parts/partsApiSlice";

// Form validation schema
const feedbackSchema = z.object({
  topic: z.string().min(1, "Topic is required"),
  sub_topic: z.string().min(1, "Sub Topic is required"),
  feedback_description: z
    .string()
    .min(10, "Feedback must be at least 10 characters"),
});

type FeedbackFormValues = z.infer<typeof feedbackSchema>;

// Static topic list
const topicData = [
  {
    topic: "APPLICATION RELATED",
    sub_topic: ["APPLICATION NOT WORKING PROPERLY", "APPLICATION WORKING SLOW"],
  },
  {
    topic: "FUNCTIONALITY RELATED",
    sub_topic: [
      "CHANGE HISTORY NOT VISIBLE",
      "OBSOLETE PART (OP) DETAILS NOT VISIBLE",
      "PART CHANGE DETAILS NOT VISIBLE AGAINST RED BLINK",
      "SEARCH OPTIONS NOT WORKING PROPERLY",
      "SUPERSESSION PART (SP) DETAILS NOT VISIBLE",
      "UNABLE TO DOWNLOAD CART REPORT",
      "UNABLE TO DOWNLOAD EXCEL REPORT",
      "UNABLE TO DOWNLOAD PDF FROM PRINT OPTION",
      "WHERE USED NOT VISIBLE",
    ],
  },
  {
    topic: "GENERAL FEEDBACK / SUGGESTION",
    sub_topic: ["SUGGESTIONS"],
  },
  {
    topic: "INFORMATION RELATED",
    sub_topic: [
      "COULD NOT FIND AGGREGATE OR GROUP NO.",
      "IMAGE & PART LIST MIS-MATCH",
      "IMAGE NOT VISIBLE",
      "PART NUMBER RELATED FEEDBACK",
    ],
  },
  {
    topic: "PARTS ORDERING",
    sub_topic: ["UNABLE TO ORDER"],
  },
];

const FeedbackForm = () => {
  const closeRef = useRef<HTMLButtonElement>(null); // Ref to close modal
  const { assembly_no } = useParams<{ assembly_no: string }>();

  const [postPartsFeedback] = usePostPartsFeedbackMutation(); // Feedback mutation

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    watch,
    formState: { errors },
  } = useForm<FeedbackFormValues>({
    resolver: zodResolver(feedbackSchema), // Schema validation
    defaultValues: {
      topic: "",
      sub_topic: "",
      feedback_description: "",
    },
  });

  const selectedTopic = watch("topic"); // Watch selected topic
  const subTopicOptions =
    topicData.find((t) => t.topic === selectedTopic)?.sub_topic || [];

  // Form submit handler
  const onSubmit = async (values: FeedbackFormValues, event: any) => {
    event?.preventDefault();

    if (!assembly_no) {
      toast.error("Assembly number is missing.");
      return;
    }

    try {
      const response = await postPartsFeedback({
        ...values,
        assembly_no,
        feedback_date: new Date().toISOString().split("T")[0],
      }).unwrap();
      toast.success(response.message);
      reset(); // Reset form fields
      closeRef.current?.click(); // Close dialog
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col items-end m-auto gap-5 w-[100%]"
    >
      <div className="w-full flex flex-col gap-5">
        {/* Topic field */}
        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium">Topic</label>
          <Select
            onValueChange={(value) => {
              setValue("topic", value);
              setValue("sub_topic", "");
            }}
            value={selectedTopic}
          >
            <SelectTrigger className="w-full border-gray-300">
              <SelectValue placeholder="Select Topic" />
            </SelectTrigger>
            <SelectContent>
              {topicData.map(({ topic }) => (
                <SelectItem key={topic} value={topic}>
                  {topic}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors.topic && (
            <p className="text-primary text-sm">{errors.topic.message}</p>
          )}
        </div>

        {/* Sub Topic field */}
        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium">Sub Topic</label>
          <Select
            onValueChange={(value) => setValue("sub_topic", value)}
            disabled={!selectedTopic}
            value={watch("sub_topic")}
          >
            <SelectTrigger className="w-full border-gray-300">
              <SelectValue placeholder="Select Sub Topic" />
            </SelectTrigger>
            <SelectContent>
              {subTopicOptions.map((sub) => (
                <SelectItem key={sub} value={sub}>
                  {sub}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors.sub_topic && (
            <p className="text-primary text-sm">{errors.sub_topic.message}</p>
          )}
        </div>

        {/* Feedback textarea */}
        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium">Feedback Description</label>
          <Textarea
            placeholder="Type your feedback..."
            {...register("feedback_description")}
          />
          {errors.feedback_description && (
            <p className="text-primary text-sm">
              {errors.feedback_description.message}
            </p>
          )}
        </div>
      </div>

      {/* Submit button */}
      <Button type="submit" className="w-fit md:w-full">
        Submit Feedback
      </Button>
      <DialogClose ref={closeRef} />
    </form>
  );
};

export default FeedbackForm;
