import {
  Box,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  TextField,
  Typography,
} from "@mui/material";
import { ContentHeader } from "../../components/ContentHeader";
import { Layout } from "../../components/Layout";
import { useEffect, useRef, useState } from "react";
import api from "../../utils/api";
import { internalPath } from "../../utils/constants";
import type { AxiosError } from "axios";
import { useParams } from "react-router-dom";
import { useSnackbar } from "../../context/Snackbar";
import { useLoading } from "../../context/Loading";
import { ActionForm } from "../../components/ActionForm";
import type { ContentFormProps } from "../../interfaces/content";
import {
  LinkBubbleMenu,
  RichTextEditor,
  TableBubbleMenu,
  type RichTextEditorRef,
} from "mui-tiptap";
import EditorMenuControls from "../../components/EditorMenuControls";
import { extensions } from "../../utils/extensions";
import { contentTypes } from "../../constants/content";

export default function ViewContent() {
  const { loading } = useLoading();
  const { showSnackbar } = useSnackbar();
  const { id } = useParams<{ id: string }>();
  const richTextEditorRef = useRef<RichTextEditorRef>(null);
  const [contentForm, setContentForm] = useState<ContentFormProps>({
    type: "article",
    title: "",
    author: "",
    coverUrl: "",
    content: "",
  });
  const [preview, setPreview] = useState<string | null>(null);

  useEffect(() => {
    if (id) {
      fetchContentData(id);
    }
  }, [id]);

  const fetchContentData = async (id: string) => {
    try {
      const content = await api.get(`/content/${id}`);

      setContentForm(content.data);
      setPreview(content.data.coverUrl);
    } catch (error) {
      const err = error as AxiosError<{ message: string }>;
      showSnackbar(err.message, "error");
    }
  };

  return (
    <Layout>
      <ContentHeader title="Detail Konten" />
      <Box
        className="flex flex-col gap-4 mt-4"
        component="form"
        autoComplete="off"
      >
        <FormControl required disabled>
          <InputLabel id="demo-simple-select-required-label">Tipe</InputLabel>
          <Select
            labelId="demo-simple-select-required-label"
            id="demo-simple-select-required"
            label="Tipe *"
            value={contentForm.type}
            required
            disabled
          >
            {contentTypes.map((contentType) => (
              <MenuItem key={contentType.value} value={contentType.value}>
                {contentType.text}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
        <TextField label="Judul" required disabled value={contentForm.title} />
        <TextField label="Penulis" disabled value={contentForm.author} />
        <Typography fontWeight="bold">Gambar</Typography>
        <Box className="w-100 md:w-[30%]">
          {preview && (
            <Box className="h-75" component="img" src={preview} alt="Preview" />
          )}
        </Box>
        <Typography fontWeight="bold">Isi Konten *</Typography>
        <RichTextEditor
          ref={richTextEditorRef}
          key={contentForm.content}
          content={contentForm.content}
          editable={false}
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
        <ActionForm
          backPath={`${internalPath}/content`}
          loading={loading}
          isEditable={false}
        />
      </Box>
    </Layout>
  );
}
