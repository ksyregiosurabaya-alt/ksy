import { DataGrid, type GridRowsProp, type GridColDef } from "@mui/x-data-grid";
import { useEffect, useState } from "react";
import type { AxiosError } from "axios";
import { useLocation, useNavigate } from "react-router-dom";
import { Layout } from "../../components/Layout";
import api from "../../utils/api";
import { internalPath } from "../../utils/constants";
import { ActionRow } from "../../components/ActionRow";
import { ContentHeader } from "../../components/ContentHeader";
import { useSnackbar } from "../../context/Snackbar";
import { useLoading } from "../../context/Loading";
import { ConfirmationDialog } from "../../components/ConfirmationDialog";
import { Chip } from "@mui/material";

interface User {
  _id: string;
  username: string;
  name: string;
  createdBy: string;
  updatedBy: string;
  action: React.ReactNode;
}

export default function User() {
  const navigate = useNavigate();
  const location = useLocation();
  const { loading } = useLoading();
  const { showSnackbar } = useSnackbar();
  const authId = localStorage.getItem("userId");
  const successMessage = location.state?.successMessage;
  const [user, setUser] = useState<GridRowsProp>([]);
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
    { field: "username", headerName: "Username", flex: 1 },
    { field: "name", headerName: "Nama", flex: 1 },
    {
      field: "status",
      headerName: "Status",
      flex: 1,
      renderCell: (params) =>
        params.value ? (
          <Chip
            label="Aktif"
            color="success"
            variant="filled"
            sx={{ fontWeight: "bold" }}
          />
        ) : (
          <Chip
            label="Tidak Aktif"
            color="error"
            variant="filled"
            sx={{ fontWeight: "bold" }}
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
    fetchUser();
    if (successMessage) {
      showSnackbar(successMessage, "success");
      window.history.replaceState({}, document.title);
    }
  }, []);

  const fetchUser = async () => {
    try {
      const users = await api.get("/user");
      setUser(users.data);
    } catch (error) {
      const err = error as AxiosError<{ message: string }>;
      showSnackbar(err.message, "error");
    }
  };

  const handleEdit = (data: User) => {
    navigate(`${internalPath}/user/edit/${data._id}`);
  };

  const handleView = (data: User) => {
    navigate(`${internalPath}/user/view/${data._id}`);
  };

  const handleDelete = (id: string) => {
    setOpenDeleteDialog(true);
    setSelectedId(id);
  };

  const handleConfirmDelete = async () => {
    try {
      await api.patch(`/user/${selectedId}`, { updatedBy: authId });
      showSnackbar("Berhasil menghapus data pengguna", "success");
      fetchUser();
    } catch (error) {
      const err = error as AxiosError<{ message: string }>;
      showSnackbar(err.message, "error");
    } finally {
      setOpenDeleteDialog(false);
      setSelectedId(null);
    }
  };

  return (
    <Layout>
      <ContentHeader
        title="Daftar Pengguna"
        pathLink={`${internalPath}/user/add`}
      />
      <ConfirmationDialog
        open={openDeleteDialog}
        title="Hapus data"
        content="Apakah Anda yakin ingin menghapus data ini?"
        handleClose={() => setOpenDeleteDialog(false)}
        handleConfirm={handleConfirmDelete}
      />
      <DataGrid
        rows={user}
        columns={columns}
        getRowId={(row) => row._id}
        loading={loading}
        showToolbar
        disableColumnResize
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
