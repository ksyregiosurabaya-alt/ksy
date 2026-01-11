import { useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import type { AxiosError } from "axios";
import { Box, Button, TextField, Typography } from "@mui/material";
import { Cancel, Save } from "@mui/icons-material";
import { ContentHeader } from "../../components/ContentHeader";
import { InputFileUpload } from "../../components/InputFileUpload";
import { Layout } from "../../components/Layout";
import { useSnackbar } from "../../context/Snackbar";
import { useLoading } from "../../context/Loading";
import type { BookFormProps, BookPageFormProps } from "../../interfaces/book";
import api from "../../utils/api";
import { internalPath } from "../../utils/constants";
import { DataGrid, type GridColDef } from "@mui/x-data-grid";
import { ActionRow } from "../../components/ActionRow";
import { ConfirmationDialog } from "../../components/ConfirmationDialog";
import { CustomModal } from "../../components/CustomModal";
import {
  LinkBubbleMenu,
  RichTextEditor,
  TableBubbleMenu,
  type RichTextEditorRef,
} from "mui-tiptap";
import EditorMenuControls from "../../components/EditorMenuControls";
import { ActionForm } from "../../components/ActionForm";
import { extensions } from "../../utils/extensions";

const bookPageFormDefault = {
  _id: "",
  pageNumber: 0,
  content: "",
  status: true,
};

const bookPageConfigDefault = {
  title: "Ubah Isi Buku",
  editable: true,
};

export default function EditBook() {
  const navigate = useNavigate();
  const { loading } = useLoading();
  const { showSnackbar } = useSnackbar();
  const authId = localStorage.getItem("userId");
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
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [bookPage, setBookPage] = useState<BookPageFormProps[]>([]);
  const [paginationModel, setPaginationModel] = useState({
    page: 0,
    pageSize: 10,
  });
  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
  const [openBookPageModal, setOpenBookPageModal] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);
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
          <ActionRow
            onEdit={() => handleEdit(params.row)}
            onView={() => handleView(params.row)}
            onDelete={() => handleDelete(params.row._id)}
          />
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

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    try {
      const formData = new FormData();
      formData.append("title", bookForm.title);
      formData.append("author", bookForm.author);
      formData.append("coverUrl", bookForm.coverUrl);
      formData.append("description", bookForm.description);
      formData.append("totalPages", bookForm.totalPages?.toString() || "0");
      formData.append("pages", JSON.stringify(bookPage));
      formData.append("updatedBy", authId || "");

      if (file) {
        formData.append("file", file);
      }
      console.log(bookForm);

      await api.put(`/book/${id}`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      navigate(`${internalPath}/book`, {
        state: {
          successMessage: "Berhasil mengubah data buku",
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
    setBookForm({ ...bookForm, coverUrl: "" });
  };

  const handleEdit = (data: BookPageFormProps) => {
    setBookPageConfig({ title: "Ubah Isi Buku", editable: true });
    setBookPageForm(data);
    setSelectedId(data._id);
    setOpenBookPageModal(true);
  };

  const handleView = (data: BookPageFormProps) => {
    setBookPageConfig({ title: "Detail Isi Buku", editable: false });
    setBookPageForm(data);
    setSelectedId(data._id);
    setOpenBookPageModal(true);
  };

  const handleDelete = (id: string) => {
    setOpenDeleteDialog(true);
    setSelectedId(id);
  };

  const handleAddPage = () => {
    setOpenBookPageModal(true);
  };

  const handleConfirmDelete = () => {
    const newBookPage = bookPage.filter((page) => page._id !== selectedId);
    setBookPage(newBookPage);
    showSnackbar("Berhasil menghapus isi buku", "success");
    setOpenDeleteDialog(false);
    setSelectedId(null);
  };

  const isDuplicatePage = ({
    bookPages,
    newPage,
    currentId,
  }: {
    bookPages: BookPageFormProps[];
    newPage: number;
    currentId: string | null;
  }) =>
    bookPages.some(
      (bookPage) =>
        bookPage.pageNumber === newPage && bookPage._id !== currentId
    );

  const handleSavePage = () => {
    const pageNumber = bookPageForm.pageNumber;
    if (!pageNumber) {
      showSnackbar("Halaman wajib diisi!", "error");
      return;
    }
    if (
      isDuplicatePage({
        bookPages: bookPage,
        newPage: pageNumber,
        currentId: selectedId,
      })
    ) {
      showSnackbar(`Halaman nomor ${pageNumber} sudah ada!`, "error");
      return;
    }

    const content = richTextEditorRef.current?.editor?.getHTML() ?? "";
    const bookPageData = { ...bookPageForm, _id: crypto.randomUUID(), content };
    setBookPageForm(bookPageData);
    if (!selectedId) {
      setBookPage((previous) => [...previous, bookPageData]);
      showSnackbar("Berhasil menambah isi buku", "success");
    } else {
      setBookPage((prev) =>
        prev.map((bookPage) =>
          bookPage._id === selectedId
            ? {
                ...bookPage,
                ...bookPageForm,
                content,
              }
            : bookPage
        )
      );
      showSnackbar("Berhasil mengubah isi buku", "success");
    }
    handleCloseModal();
  };

  const handleCloseModal = () => {
    setOpenBookPageModal(false);
    setBookPageForm(bookPageFormDefault);
    setBookPageConfig(bookPageConfigDefault);
    setSelectedId(null);
  };

  return (
    <Layout>
      <ContentHeader title="Ubah Buku" />
      <ConfirmationDialog
        open={openDeleteDialog}
        title="Hapus data"
        content="Apakah Anda yakin ingin menghapus data ini?"
        handleClose={() => setOpenDeleteDialog(false)}
        handleConfirm={handleConfirmDelete}
      />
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
          {bookPageConfig.editable && (
            <Box className="flex justify-end">
              <Button
                color="success"
                variant="contained"
                startIcon={<Save />}
                onClick={handleSavePage}
              >
                Simpan
              </Button>
            </Box>
          )}
        </Box>
      </CustomModal>
      <Box
        className="flex flex-col gap-4 mt-4"
        component="form"
        autoComplete="off"
        onSubmit={handleSubmit}
      >
        <TextField
          label="Judul"
          required
          value={bookForm.title}
          disabled={loading}
          onChange={(event) =>
            setBookForm({ ...bookForm, title: event.target.value })
          }
        />
        <TextField
          label="Penulis"
          value={bookForm.author}
          disabled={loading}
          onChange={(event) =>
            setBookForm({ ...bookForm, author: event.target.value })
          }
        />
        <TextField
          label="Deskripsi"
          value={bookForm.description}
          disabled={loading}
          onChange={(event) =>
            setBookForm({ ...bookForm, description: event.target.value })
          }
        />
        <Typography fontWeight="bold">Cover Buku</Typography>
        <Box className="w-100 md:w-[30%]">
          <InputFileUpload
            preview={preview}
            handleFileChange={handleFileChange}
            handleCancelUpload={handleCancelUpload}
          />
        </Box>
        <TextField
          label="Total Halaman"
          type="number"
          value={bookForm.totalPages || ""}
          disabled={loading}
          onChange={(event) =>
            setBookForm({
              ...bookForm,
              totalPages: parseInt(event.target.value),
            })
          }
        />
        <ContentHeader title="Daftar Isi Buku" handleClick={handleAddPage} />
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
        <ActionForm backPath={`${internalPath}/book`} loading={loading} />
      </Box>
    </Layout>
  );
}
