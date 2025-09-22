import { useState } from "react";

//Alert
import toast from "react-hot-toast";

//Editor
import RichTextEditor from "reactjs-tiptap-editor";
import { BaseKit } from "reactjs-tiptap-editor";
import { TextAlign } from "reactjs-tiptap-editor/textalign";
import { Italic } from "reactjs-tiptap-editor/italic";
import { Image } from "reactjs-tiptap-editor/image";
import { OrderedList } from "reactjs-tiptap-editor/orderedlist";
import { Video } from "reactjs-tiptap-editor/video";
import { Table } from "reactjs-tiptap-editor/table";
import { Highlight } from "reactjs-tiptap-editor/highlight";
import { Color } from "reactjs-tiptap-editor/color";
import { TextUnderline } from "reactjs-tiptap-editor/textunderline";
import { FontFamily } from "reactjs-tiptap-editor/fontfamily";
import { FontSize } from "reactjs-tiptap-editor/fontsize";
import { LineHeight } from "reactjs-tiptap-editor/lineheight";
import { Link } from "reactjs-tiptap-editor/link";
import { SubAndSuperScript } from "reactjs-tiptap-editor/subandsuperscript";
import { TrailingNode } from "reactjs-tiptap-editor/trailingnode";
import { Emoji } from "reactjs-tiptap-editor/emoji";
import { HorizontalRule } from "reactjs-tiptap-editor/horizontalrule";
import { Clear } from "reactjs-tiptap-editor/clear";
import { ExportPdf } from "reactjs-tiptap-editor/exportpdf";
import { ExportWord } from "reactjs-tiptap-editor/exportword";
import { ImportWord } from "reactjs-tiptap-editor/importword";
import { Iframe } from "reactjs-tiptap-editor/iframe";
import { Indent } from "reactjs-tiptap-editor/indent";
import { BulletList } from "reactjs-tiptap-editor/bulletlist";
import { SlashCommand } from "reactjs-tiptap-editor/slashcommand";
import { History } from "reactjs-tiptap-editor/history";
import { Bold } from "reactjs-tiptap-editor/bold";
import { ColumnActionButton } from "reactjs-tiptap-editor/multicolumn";
import { Blockquote } from "reactjs-tiptap-editor/blockquote";

// Styling
import "reactjs-tiptap-editor/style.css";
import { Button } from "@/components/ui/button";

const Editor = () => {
  const [content, setContent] = useState<any>(null); // Editor content state

  const handleSave = () => {
    toast.success("Content logged to console."); // Show success toast
  };

  const handleImageUpload = async (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (reader.result) {
          resolve(reader.result.toString()); // Return base64 image
        } else {
          reject("Failed to read image file"); // Error reading file
        }
      };
      reader.readAsDataURL(file); // Read file as base64
    });
  };

  const extensions = [
    BaseKit.configure({
      placeholder: { showOnlyCurrent: true }, // Show placeholder on current line only
      characterCount: false, // Disable character count
    }),
    TextAlign,
    Italic,
    Bold,
    TextUnderline,
    Blockquote,
    Image.configure({ upload: handleImageUpload }), // Configure image upload
    Video,
    Table,
    ColumnActionButton,
    Highlight,
    Color,
    FontFamily,
    FontSize,
    LineHeight,
    Link,
    OrderedList,
    BulletList,
    SubAndSuperScript,
    TrailingNode,
    Emoji,
    HorizontalRule,
    ExportPdf,
    ExportWord,
    ImportWord,
    Iframe,
    Indent,
    SlashCommand,
    Clear,
    History,
  ]; // Editor extensions

  return (
    <div className="py-6 px-18 flex flex-col gap-5">
      <div className="flex justify-between">
        <h2 className="text-xl font-bold">DOCX Editor</h2>
        <Button className="w-20" onClick={handleSave}>
          Save {/* Save button */}
        </Button>
      </div>

      <RichTextEditor
        content={content}
        onChangeContent={setContent} // Update content state
        output="json" // Output format
        extensions={extensions} // Editor features
        contentClass="prose bg-white py-6 max-h-[60dvh] overflow-auto" // Styling
      />

      <div className="pt-2 text-sm text-gray-500">
        <p>
          📄 Use the <strong>Import Word</strong> button in the toolbar to
          upload a <code>.docx</code> file.
        </p>
        <p>
          🖼 Use the <strong>Image</strong> button to upload images manually.
          Embedded Word images are not supported.
        </p>
      </div>
    </div>
  );
};

export default Editor;
