import { Button } from "@mui/material";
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
  const { showSnackbar } = useSnackbar();
  const successMessage = location.state?.successMessage;
  const [user, setUser] = useState<GridRowsProp>([]);
  const [loading, setLoading] = useState(false);
  const [paginationModel, setPaginationModel] = useState({
    page: 0,
    pageSize: 10,
  });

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
      renderCell: (params) => (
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
    setLoading(true);
    try {
      const users = await api.get("/user");
      let data = [];
      if (!!users.data.length) {
        data = users.data.map((data: User) => ({
          ...data,
          action: <Button>Edit</Button>,
        }));
      }
      setUser(data);
    } catch (error) {
      const err = error as AxiosError<{ message: string }>;
      showSnackbar(err.message, "error");
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (data: User) => {
    navigate(`${internalPath}/user/edit/${data._id}`);
  };

  const handleView = (data: User) => {
    navigate(`${internalPath}/user/view/${data._id}`);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Hapus data ini?")) return;
    await api.delete(`/users/${id}`);
  };

  return (
    <Layout>
      <ContentHeader
        title="Daftar Pengguna"
        pathLink={`${internalPath}/user/add`}
      />
      <DataGrid
        rows={user}
        columns={columns}
        loading={loading}
        getRowId={(row) => row._id}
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
