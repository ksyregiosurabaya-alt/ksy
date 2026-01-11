import { useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import type { AxiosError } from "axios";
import { Box, TextField, Typography } from "@mui/material";
import { Cancel } from "@mui/icons-material";
import { ContentHeader } from "../../components/ContentHeader";
import { Layout } from "../../components/Layout";
import { useSnackbar } from "../../context/Snackbar";
import { useLoading } from "../../context/Loading";
import type { BookFormProps, BookPageFormProps } from "../../interfaces/book";
import api from "../../utils/api";
import { internalPath } from "../../utils/constants";
import { DataGrid, type GridColDef } from "@mui/x-data-grid";
import { ActionRow } from "../../components/ActionRow";
import {
  LinkBubbleMenu,
  RichTextEditor,
  TableBubbleMenu,
  type RichTextEditorRef,
} from "mui-tiptap";
import EditorMenuControls from "../../components/EditorMenuControls";
import { ActionForm } from "../../components/ActionForm";
import { extensions } from "../../utils/extensions";
import { CustomModal } from "../../components/CustomModal";

const bookPageFormDefault = {
  _id: "",
  pageNumber: 0,
  content: "",
  status: true,
};

const bookPageConfigDefault = {
  title: "Detail Isi Buku",
  editable: false,
};

export default function AddBook() {
  const { loading } = useLoading();
  const { showSnackbar } = useSnackbar();
  const { id } = useParams<{ id: string }>();
  const richTextEditorRef = useRef<RichTextEditorRef>(null);
  const [bookForm, setBookForm] = useState<BookFormProps>({
    title: "",
    author: "",
    description: "",
    coverUrl: "",
    totalPages: 0,
  });
  const [bookPageForm, setBookPageForm] =
    useState<BookPageFormProps>(bookPageFormDefault);
  const [preview, setPreview] = useState<string | null>(null);
  const [bookPage, setBookPage] = useState<BookPageFormProps[]>([]);
  const [paginationModel, setPaginationModel] = useState({
    page: 0,
    pageSize: 10,
  });
  const [openBookPageModal, setOpenBookPageModal] = useState(false);
  const [bookPageConfig, setBookPageConfig] = useState(bookPageConfigDefault);

  const columns: GridColDef[] = [
    {
      field: "no",
      headerName: "No",
      width: 70,
      renderCell: (params) =>
        paginationModel.page * paginationModel.pageSize +
        params.api.getRowIndexRelativeToVisibleRows(params.id) +
        1,
    },
    { field: "pageNumber", headerName: "Halaman", width: 80 },
    { field: "content", headerName: "Konten", flex: 1 },
    {
      field: "createdBy",
      headerName: "Dibuat Oleh",
      valueGetter: (_, row) => row.createdBy?.name || "-",
      flex: 1,
    },
    {
      field: "updatedBy",
      headerName: "Diperbaharui Oleh",
      valueGetter: (_, row) => row.updatedBy?.name || "-",
      flex: 1,
    },
    {
      field: "action",
      headerName: "Aksi",
      sortable: false,
      filterable: false,
      width: 300,
      renderCell: (params) =>
        params.row.status && (
          <ActionRow onView={() => handleView(params.row)} />
        ),
    },
  ];

  useEffect(() => {
    if (id) {
      fetchBookData(id);
    }
  }, [id]);

  const fetchBookData = async (id: string) => {
    try {
      const books = await api.get(`/book/${id}`);
      const bookPages = await api.get(`/book/pages/${id}`);

      setBookForm(books.data);
      setPreview(books.data.coverUrl);
      setBookPage(bookPages.data);
    } catch (error) {
      const err = error as AxiosError<{ message: string }>;
      showSnackbar(err.message, "error");
    }
  };

  const handleView = (data: BookPageFormProps) => {
    setBookPageConfig({ title: "Detail Isi Buku", editable: false });
    setBookPageForm(data);
    setOpenBookPageModal(true);
  };

  const handleCloseModal = () => {
    setOpenBookPageModal(false);
    setBookPageForm(bookPageFormDefault);
    setBookPageConfig(bookPageConfigDefault);
  };

  return (
    <Layout>
      <ContentHeader title="Detail Buku" />
      <CustomModal open={openBookPageModal} onClose={handleCloseModal}>
        <Box className="flex justify-between">
          <ContentHeader title={bookPageConfig.title} />
          <Cancel className="cursor-pointer" onClick={handleCloseModal} />
        </Box>
        <Box className="flex flex-col gap-4">
          <TextField
            label="Halaman"
            required
            type="number"
            disabled={loading || !bookPageConfig.editable}
            value={bookPageForm.pageNumber}
            onChange={(event) =>
              setBookPageForm({
                ...bookPageForm,
                pageNumber: parseInt(event.target.value),
              })
            }
          />
          <RichTextEditor
            ref={richTextEditorRef}
            editable={bookPageConfig.editable}
            content={bookPageForm.content}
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
        </Box>
      </CustomModal>
      <Box
        className="flex flex-col gap-4 mt-4"
        component="form"
        autoComplete="off"
      >
        <TextField
          label="Judul"
          required
          value={bookForm.title}
          disabled={true}
          onChange={(event) =>
            setBookForm({ ...bookForm, title: event.target.value })
          }
        />
        <TextField
          label="Penulis"
          value={bookForm.author}
          disabled={true}
          onChange={(event) =>
            setBookForm({ ...bookForm, author: event.target.value })
          }
        />
        <TextField
          label="Deskripsi"
          value={bookForm.description}
          disabled={true}
          onChange={(event) =>
            setBookForm({ ...bookForm, description: event.target.value })
          }
        />
        <Typography fontWeight="bold">Cover Buku</Typography>
        <Box className="w-100 md:w-[30%]">
          {preview && (
            <Box className="h-75" component="img" src={preview} alt="Preview" />
          )}
        </Box>
        <TextField
          label="Total Halaman"
          type="number"
          value={bookForm.totalPages || ""}
          disabled={true}
          onChange={(event) =>
            setBookForm({
              ...bookForm,
              totalPages: parseInt(event.target.value),
            })
          }
        />
        <ContentHeader title="Daftar Isi Buku" />
        <DataGrid
          rows={bookPage}
          columns={columns}
          getRowId={(row) => row._id}
          loading={loading}
          disableColumnResize
          isRowSelectable={() => false}
          slotProps={{
            loadingOverlay: {
              variant: "linear-progress",
              noRowsVariant: "skeleton",
            },
          }}
          pageSizeOptions={[10, 25, 50, 100]}
          paginationModel={paginationModel}
          onPaginationModelChange={setPaginationModel}
          initialState={{
            pagination: {
              paginationModel: {
                pageSize: 10,
                page: 0,
              },
            },
          }}
        />
        <ActionForm
          backPath={`${internalPath}/book`}
          loading={loading}
          isEditable={false}
        />
      </Box>
    </Layout>
  );
}
