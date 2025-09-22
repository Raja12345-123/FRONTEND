import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { useSelector } from "react-redux";
import { RootState } from "@/redux/store/store";

const generalInfo = {
  id: 1,
  code: 21,
  topicTitle: "00-GENERAL INFORMATION",
  description: "Tech writer will paste changes or instructions here",
  metadata: "[]",
  status: "Draft",
  includeLegacyMapping: false,
  includeMasterData: false,
  dtdTemplate: `<!-- Default DTD skeleton -->
<!ELEMENT topic (title,description,content*)>
<!ELEMENT title (#PCDATA)>
<!ELEMENT description (#PCDATA)>`,
};

const SelectedAggregate = () => {
  const { servicePdf } = useSelector((state: RootState) => state.service);
  const [formData, setFormData] = useState({
    topicTitle: servicePdf?.agg_name || "00-GENERAL INFORMATION",
    description:
      generalInfo?.description ||
      "Tech writer will paste changes or instructions here",
    metadata: generalInfo?.metadata || "[]",
    status: generalInfo?.status || "Draft",
    includeLegacyMapping: generalInfo?.includeLegacyMapping || false,
    includeMasterData: generalInfo?.includeMasterData || false,
    dtdTemplate:
      generalInfo?.dtdTemplate ||
      `<!-- Default DTD skeleton -->
<!ELEMENT topic (title,description,content*)>
<!ELEMENT title (#PCDATA)>
<!ELEMENT description (#PCDATA)>`,
  });

  const [xmlContent, setXmlContent] = useState("");
  const [dtdContent, setDtdContent] = useState(`<!-- Default DTD skeleton -->
<!ELEMENT topic (title,description,content*)>
<!ELEMENT title (#PCDATA)>
<!ELEMENT description (#PCDATA)>`);

  console.log(setXmlContent, setDtdContent);

  useEffect(() => {
    setFormData({ ...formData, topicTitle: servicePdf.agg_name });
  }, [servicePdf]);

  const handleSaveDraft = async () => {};

  const handleValidate = async () => {
    // try {
    //   const result = await generateXML(id).unwrap();
    //   setXmlContent(result.xml);
    //   setDtdContent(result.dtd);
    // } catch (error) {
    //   console.error("Failed to generate XML:", error);
    // }
  };

  return (
    <Card className="h-[98%]">
      <CardHeader>
        <div className="flex justify-between">
          <CardTitle className="text-lg font-semibold">
            {servicePdf.agg_name}
            <p className="text-sm text-muted-foreground">Code: 00 • legacy</p>
          </CardTitle>
          <div className="flex gap-2 ">
            <Button variant="outline" onClick={handleSaveDraft}>
              Save draft
            </Button>
            <Button>Generate XML</Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col space-y-2">
          <div className="flex gap-2">
            <div className="w-4/5 space-y-2">
              <Label htmlFor="topic-title">Topic Title</Label>
              <Input
                id="topic-title"
                value={formData.topicTitle}
                onChange={(e) =>
                  setFormData({ ...formData, topicTitle: e.target.value })
                }
                className="mt-1"
              />
              <div className="space-y-2">
                <div>
                  <Label htmlFor="description">
                    Description / Tech Writer Notes
                  </Label>
                  <Textarea
                    id="description"
                    value={formData.description}
                    onChange={(e) =>
                      setFormData({ ...formData, description: e.target.value })
                    }
                    className="mt-1 min-h-[80px]"
                  />
                </div>
                <div>
                  <Label htmlFor="metadata">Pins / Metadata (JSON)</Label>
                  <Textarea
                    id="metadata"
                    value={formData.metadata}
                    onChange={(e) =>
                      setFormData({ ...formData, metadata: e.target.value })
                    }
                    className="h-40 mt-1 font-mono text-sm"
                    placeholder="[]"
                  />
                </div>
              </div>
            </div>

            <div className=" w-1/3 space-y-2">
              <div className="w-32">
                <Label htmlFor="status">Status</Label>
                <Select
                  value={formData.status}
                  onValueChange={(value) =>
                    setFormData({ ...formData, status: value as any })
                  }
                >
                  <SelectTrigger className="mt-1">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Draft">Draft</SelectItem>
                    <SelectItem value="Published">Published</SelectItem>
                    <SelectItem value="Archived">Archived</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Label>Preview Options</Label>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="legacy-mapping"
                  checked={formData.includeLegacyMapping}
                  onCheckedChange={(checked) =>
                    setFormData((prev) => ({
                      ...prev,
                      includeLegacyMapping: !!checked as boolean,
                    }))
                  }
                />
                <Label htmlFor="legacy-mapping" className="text-sm">
                  Include legacy mapping
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="master-data"
                  checked={formData.includeMasterData}
                  onCheckedChange={(checked) =>
                    setFormData((prev) => ({
                      ...prev,
                      includeMasterData: !!checked as boolean,
                    }))
                  }
                />
                <Label htmlFor="master-data" className="text-sm">
                  Include Master data
                </Label>
              </div>
              <div>
                <Label htmlFor="dtd-template">DTD Template</Label>
                <Textarea
                  id="dtd-template"
                  value={formData.dtdTemplate}
                  onChange={(e) =>
                    setFormData({ ...formData, dtdTemplate: e.target.value })
                  }
                  className="mt-1 min-h-[120px] font-mono text-sm"
                />
              </div>
            </div>
          </div>
          <div className="flex gap-2">
            <div>
              <h2 className="text-lg font-semibold mb-2">XML Preview</h2>
              <div className="bg-muted/50 rounded-md p-4 min-h-[100px]">
                {xmlContent ? (
                  <pre className="text-sm font-mono whitespace-pre-wrap">
                    {xmlContent}
                  </pre>
                ) : (
                  <p className="text-sm text-muted-foreground">
                    XML preview will appear here after generation
                  </p>
                )}
              </div>
            </div>

            <div>
              <div className="flex flex-row items-center justify-between mb-2">
                <h2 className="text-lg font-semibold">DTD Preview</h2>
                <Button variant="link" size="sm" onClick={handleValidate}>
                  Validate
                </Button>
              </div>

              <div className="bg-muted/50 rounded-md p-4 min-h-[100px]">
                <pre className="text-sm font-mono whitespace-pre-wrap">
                  {dtdContent}
                </pre>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default SelectedAggregate;
