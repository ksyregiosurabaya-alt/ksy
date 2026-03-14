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
import type { Banner } from "../../interfaces/banner";
import { internalPath } from "../../constants/navigation";

export default function Banner() {
  const navigate = useNavigate();
  const location = useLocation();
  const { loading } = useLoading();
  const { showSnackbar } = useSnackbar();
  const authId = localStorage.getItem("userId");
  const successMessage = location.state?.successMessage;
  const [banner, setBanner] = useState<GridRowsProp>([]);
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
    { field: "title", headerName: "Judul", flex: 1 },
    {
      field: "imageUrl",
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
    { field: "order", headerName: "Urutan", width: 70 },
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
    fetchBanner();
    if (successMessage) {
      showSnackbar(successMessage, "success");
      window.history.replaceState({}, document.title);
    }
  }, []);

  const fetchBanner = async () => {
    try {
      const banners = await api.get("/banner");
      setBanner(banners.data);
    } catch (error) {
      const err = error as AxiosError<{ message: string }>;
      showSnackbar(err.message, "error");
    }
  };

  const handleEdit = (data: Banner) => {
    navigate(`${internalPath}/banner/edit/${data._id}`);
  };

  const handleView = (data: Banner) => {
    navigate(`${internalPath}/banner/view/${data._id}`);
  };

  const handleDelete = (id: string) => {
    setOpenDeleteDialog(true);
    setSelectedId(id);
  };

  const handleConfirmDelete = async () => {
    try {
      await api.patch(`/banner/${selectedId}`, { updatedBy: authId });
      showSnackbar("Berhasil menghapus data banner", "success");
      fetchBanner();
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
    id: string,
  ) => {
    try {
      const { checked } = event.target;
      const message = checked
        ? "Berhasil mempublikasikan banner"
        : "Berhasil menyembunyikan banner";

      await api.patch(`/banner/publish/${id}`, {
        isPublished: checked,
        updatedBy: authId,
      });

      showSnackbar(message, "success");
      fetchBanner();
    } catch (error) {
      const err = error as AxiosError<{ message: string }>;
      showSnackbar(err.message, "error");
    }
  };

  return (
    <Layout>
      <ContentHeader
        title="Daftar Banner"
        isLink
        pathLink={`${internalPath}/banner/add`}
      />
      <ConfirmationDialog
        open={openDeleteDialog}
        title="Hapus data"
        content="Apakah Anda yakin ingin menghapus data ini?"
        handleClose={() => setOpenDeleteDialog(false)}
        handleConfirm={handleConfirmDelete}
      />
      <DataGrid
        rows={banner}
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
