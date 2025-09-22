import { useEffect } from "react";

//Form
import { useForm } from "react-hook-form";

//Validation
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

//UI Components
import {
  Accordion,
  AccordionContent,
  AccordionItem,
} from "@/components/ui/accordion";
import { FormField, FormItem } from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

//Redux
import { useGetTopicsMutation } from "@/redux/slice/api/training/trainingApiSlice";
import { useDispatch } from "react-redux";
import {
  setSearchTerm,
  setTopicId,
} from "@/redux/slice/state/training/trainingSlice";

// Updated Form Schema
const FormSchema = z.object({
  topics: z.string().optional(),
});

const Topics = ({ setInputValue }: any) => {
  const dispatch = useDispatch();
  const localData = localStorage.getItem("training_params");

  const [getTopics, { data: topicData, isLoading: isTopicLoading }] =
    useGetTopicsMutation();

  const form = useForm({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      topics: "",
    },
  });

  useEffect(() => {
    const fetch = async () => {
      if (localData) {
        const parsedData = JSON.parse(localData);
        getTopics({
          app_id: parsedData.app_id,
          model_id: parsedData.model_id,
        }).unwrap;
      }
    };
    fetch();
  }, []);

  const handleTopicsChange = async (value: string) => {
    setInputValue("");
    dispatch(setSearchTerm(""));
    dispatch(setTopicId(value));
  };

  return (
    <Accordion type="single" collapsible defaultValue="search-form">
      <AccordionItem value="search-form">
        <AccordionContent className="pb-0">
          <div>
            <div>
              {/* Topics Dropdown */}

              <FormField
                control={form.control}
                name="topics"
                render={({ field }) => (
                  <FormItem>
                    <Select
                      onValueChange={(value) => {
                        field.onChange(value); // ✅ update form state
                        handleTopicsChange(value); // ✅ also dispatch
                      }}
                      value={field.value} // ✅ bind value from form
                    >
                      <SelectTrigger className="w-full px-5 py-6 border-gray-400">
                        <SelectValue placeholder="Select Topics" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectGroup>
                          <SelectItem value="0">All</SelectItem>
                          {isTopicLoading ? (
                            <SelectItem value="__loading__" disabled>
                              Loading...
                            </SelectItem>
                          ) : topicData?.data.length ? (
                            topicData.data.map((topic) => (
                              <SelectItem
                                key={topic.tid}
                                value={String(topic.tid)}
                              >
                                {topic.topic_name}
                              </SelectItem>
                            ))
                          ) : (
                            <p className="px-5 py-2 text-sm text-muted-foreground sm:text-sm">
                              No Topics Found.
                            </p>
                          )}
                        </SelectGroup>
                      </SelectContent>
                    </Select>
                  </FormItem>
                )}
              />
            </div>
          </div>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
};

export default Topics;
