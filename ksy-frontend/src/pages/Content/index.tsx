import { DataGrid, type GridRowsProp, type GridColDef } from "@mui/x-data-grid";
import { useEffect, useState } from "react";
import type { AxiosError } from "axios";
import { Box, Switch } from "@mui/material";
import { useLocation, useNavigate } from "react-router-dom";
import { Layout } from "../../components/Layout";
import { ActionRow } from "../../components/ActionRow";
import { ContentHeader } from "../../components/ContentHeader";
import { ConfirmationDialog } from "../../components/ConfirmationDialog";
import { useSnackbar } from "../../context/Snackbar";
import { useLoading } from "../../context/Loading";
import api from "../../utils/api";
import { internalPath } from "../../utils/constants";
import type { Content } from "../../interfaces/content";

const contentType: any = {
  article: "Artikel",
  news: "Berita",
  reflection: "Renungan",
};

export default function Content() {
  const navigate = useNavigate();
  const location = useLocation();
  const { loading } = useLoading();
  const { showSnackbar } = useSnackbar();
  const authId = localStorage.getItem("userId");
  const successMessage = location.state?.successMessage;
  const [content, setContent] = useState<GridRowsProp>([]);
  const [paginationModel, setPaginationModel] = useState({
    page: 0,
    pageSize: 10,
  });
  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);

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
    {
      field: "type",
      headerName: "Tipe",
      flex: 1,
      renderCell: (params) => <Box>{contentType[params.value]}</Box>,
    },
    { field: "title", headerName: "Judul", flex: 1 },
    { field: "author", headerName: "Penulis", flex: 1 },
    {
      field: "coverUrl",
      headerName: "Gambar",
      flex: 1,
      renderCell: (params) => (
        <Box
          component="img"
          src={params.value}
          alt={params.row.title}
          sx={{ height: "75px", objectFit: "contain", my: 1 }}
        />
      ),
    },
    { field: "content", headerName: "Konten", flex: 1 },
    {
      field: "isPublished",
      headerName: "Publikasi",
      flex: 1,
      renderCell: (params) => (
        <Switch
          aria-label="Is Published"
          checked={params.value}
          onChange={(event) => handleChangePublish(event, params.row._id)}
          color="success"
        />
      ),
    },
    {
      field: "createdBy",
      headerName: "Dibuat Oleh",
      valueGetter: (_, row) => row.createdBy?.name || "Sistem",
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
    fetchContent();
    if (successMessage) {
      showSnackbar(successMessage, "success");
      window.history.replaceState({}, document.title);
    }
  }, []);

  const fetchContent = async () => {
    try {
      const contents = await api.get("/content");
      setContent(contents.data);
    } catch (error) {
      const err = error as AxiosError<{ message: string }>;
      showSnackbar(err.message, "error");
    }
  };

  const handleEdit = (data: Content) => {
    navigate(`${internalPath}/content/edit/${data._id}`);
  };

  const handleView = (data: Content) => {
    navigate(`${internalPath}/content/view/${data._id}`);
  };

  const handleDelete = (id: string) => {
    setOpenDeleteDialog(true);
    setSelectedId(id);
  };

  const handleConfirmDelete = async () => {
    try {
      await api.patch(`/content/${selectedId}`, { updatedBy: authId });
      showSnackbar("Berhasil menghapus data konten", "success");
      fetchContent();
    } catch (error) {
      const err = error as AxiosError<{ message: string }>;
      showSnackbar(err.message, "error");
    } finally {
      setOpenDeleteDialog(false);
      setSelectedId(null);
    }
  };

  const handleChangePublish = async (
    event: React.ChangeEvent<HTMLInputElement>,
    id: string
  ) => {
    try {
      const { checked } = event.target;
      const message = checked
        ? "Berhasil mempublikasikan konten"
        : "Berhasil menyembunyikan konten";

      await api.patch(`/content/publish/${id}`, {
        isPublished: checked,
        updatedBy: authId,
      });

      showSnackbar(message, "success");
      fetchContent();
    } catch (error) {
      const err = error as AxiosError<{ message: string }>;
      showSnackbar(err.message, "error");
    }
  };

  return (
    <Layout>
      <ContentHeader
        title="Daftar Konten"
        isLink
        pathLink={`${internalPath}/content/add`}
      />
      <ConfirmationDialog
        open={openDeleteDialog}
        title="Hapus data"
        content="Apakah Anda yakin ingin menghapus data ini?"
        handleClose={() => setOpenDeleteDialog(false)}
        handleConfirm={handleConfirmDelete}
      />
      <DataGrid
        rows={content}
        columns={columns}
        getRowId={(row) => row._id}
        loading={loading}
        showToolbar
        disableColumnResize
        isRowSelectable={() => false}
        getRowHeight={() => 95}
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
    </Layout>
  );
}
