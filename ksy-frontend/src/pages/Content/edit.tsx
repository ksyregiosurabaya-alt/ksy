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
import { useNavigate, useParams } from "react-router-dom";
import { useSnackbar } from "../../context/Snackbar";
import { useLoading } from "../../context/Loading";
import { InputFileUpload } from "../../components/InputFileUpload";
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

export default function EditContent() {
  const navigate = useNavigate();
  const { loading } = useLoading();
  const { showSnackbar } = useSnackbar();
  const authId = localStorage.getItem("userId");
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
  const [file, setFile] = useState<File | null>(null);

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

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    try {
      const contentData = richTextEditorRef.current?.editor?.getHTML() ?? "asd";
      if (!contentData) {
        showSnackbar("Wajib lengkapi isi konten!", "error");
        return;
      }

      const formData = new FormData();
      formData.append("type", contentForm.type);
      formData.append("title", contentForm.title);
      formData.append("author", contentForm.author);
      formData.append("coverUrl", contentForm.coverUrl);
      formData.append("content", contentData);
      formData.append("updatedBy", authId || "");

      if (file) {
        formData.append("file", file);
      }

      await api.put(`/content/${id}`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      navigate(`${internalPath}/content`, {
        state: {
          successMessage: "Berhasil menambahkan konten baru",
        },
      });
    } catch (error) {
      const err = error as AxiosError<{ message: string }>;
      showSnackbar(err.response?.data.message || err.message, "error");
    }
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files) {
      const uploadedFile = event.target.files[0];
      setFile(uploadedFile);

      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(uploadedFile);
    }
  };

  const handleCancelUpload = () => {
    setFile(null);
    setPreview(null);
  };

  return (
    <Layout>
      <ContentHeader title="Ubah Konten" />
      <Box
        className="flex flex-col gap-4 mt-4"
        component="form"
        autoComplete="off"
        onSubmit={handleSubmit}
      >
        <FormControl required>
          <InputLabel id="demo-simple-select-required-label">Tipe</InputLabel>
          <Select
            labelId="demo-simple-select-required-label"
            id="demo-simple-select-required"
            label="Tipe *"
            value={contentForm.type}
            required
            onChange={(event) =>
              setContentForm({
                ...contentForm,
                type: event.target.value,
              })
            }
          >
            {contentTypes.map((contentType) => (
              <MenuItem key={contentType.value} value={contentType.value}>
                {contentType.text}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
        <TextField
          label="Judul"
          required
          disabled={loading}
          value={contentForm.title}
          onChange={(event) =>
            setContentForm({ ...contentForm, title: event.target.value })
          }
        />
        <TextField
          label="Penulis"
          disabled={loading}
          value={contentForm.author}
          onChange={(event) =>
            setContentForm({ ...contentForm, author: event.target.value })
          }
        />
        <Typography fontWeight="bold">Gambar</Typography>
        <Box className="w-100 md:w-[30%]">
          <InputFileUpload
            preview={preview}
            handleFileChange={handleFileChange}
            handleCancelUpload={handleCancelUpload}
          />
        </Box>
        <Typography fontWeight="bold">Isi Konten *</Typography>
        <RichTextEditor
          ref={richTextEditorRef}
          key={contentForm.content}
          content={contentForm.content}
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
        <ActionForm backPath={`${internalPath}/content`} loading={loading} />
      </Box>
    </Layout>
  );
}
