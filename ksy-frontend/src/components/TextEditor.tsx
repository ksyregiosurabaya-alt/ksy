import { Typography } from "@mui/material";
import {
  LinkBubbleMenu,
  RichTextEditor,
  TableBubbleMenu,
  type RichTextEditorRef,
} from "mui-tiptap";
import { extensions } from "../utils/extensions";
import EditorMenuControls from "./EditorMenuControls";
import { forwardRef, useEffect } from "react";

interface TextEditorProps {
  content?: any;
  title: string;
  editable?: boolean;
}

export const TextEditor = forwardRef<RichTextEditorRef, TextEditorProps>(
  ({ title, content, editable }, ref) => {
    useEffect(() => {
      if (content && ref && "current" in ref && ref.current?.editor) {
        ref.current.editor.commands.setContent(content);
      }
    }, [content]);

    return (
      <>
        <Typography fontWeight="bold">{title}</Typography>
        <RichTextEditor
          ref={ref}
          content={content}
          editable={editable}
          extensions={extensions as any}
          editorProps={{
            attributes: {
              style: `
                height: 300px;
                overflow-y: auto;
              `,
            },
          }}
          sx={{
            "& .MuiTiptap-MenuBar-root": {
              backgroundColor: "info.light",
            },
            "& .ProseMirror ol": {
              paddingLeft: "1.5rem",
              listStyleType: "decimal",
            },
            "& .ProseMirror ul": {
              paddingLeft: "1.5rem",
              listStyleType: "disc",
            },
            "& .ProseMirror li": {
              marginBottom: "0.25rem",
            },
          }}
          renderControls={() => <EditorMenuControls />}
        >
          {() => (
            <>
              <LinkBubbleMenu
                sx={{
                  "& .MuiTiptap-LinkBubbleMenu-paper": {
                    backgroundColor: "white",
                  },
                }}
              />
              <TableBubbleMenu
                sx={{
                  "& .MuiTiptap-TableBubbleMenu-paper": {
                    backgroundColor: "white",
                  },
                }}
              />
            </>
          )}
        </RichTextEditor>
      </>
    );
  }
);
