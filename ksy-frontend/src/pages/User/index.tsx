import {
  Alert,
  Button,
  Snackbar,
  type SnackbarCloseReason,
} from "@mui/material";
import { DataGrid, type GridRowsProp, type GridColDef } from "@mui/x-data-grid";
import { useEffect, useState } from "react";
import type { AxiosError } from "axios";
import { useNavigate } from "react-router-dom";
import { Layout } from "../../components/Layout";
import api from "../../utils/api";
import { internalPath } from "../../utils/constants";
import { ActionRow } from "../../components/ActionRow";
import { ListHeader } from "../../components/ListHeader";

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
  const [user, setUser] = useState<GridRowsProp>([]);
  const [loading, setLoading] = useState(false);
  const [notif, setNotif] = useState<any>({
    open: false,
    severity: "success",
    message: "",
    vertical: "bottom",
    horizontal: "right",
  });
  const { vertical, horizontal, message, open, severity } = notif;
  const columns: GridColDef[] = [
    {
      field: "no",
      headerName: "No",
      width: 70,
      renderCell: (params) =>
        params.api.getRowIndexRelativeToVisibleRows(params.id) + 1,
    },
    { field: "username", headerName: "Username", flex: 1 },
    { field: "name", headerName: "Nama", flex: 1 },
    {
      field: "createdBy",
      headerName: "Dibuat Oleh",
      valueGetter: (_, row) => row.createdBy || "Sistem",
      flex: 1,
    },
    {
      field: "updatedBy",
      headerName: "Diperbaharui Oleh",
      valueGetter: (_, row) => row.updatedBy || "-",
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
      setNotif({
        ...notif,
        severity: "error",
        open: !notif.open,
        message: err.message,
      });
    } finally {
      setLoading(false);
    }
  };

  const handleClose = (
    _: React.SyntheticEvent | Event,
    reason?: SnackbarCloseReason
  ) => {
    if (reason === "clickaway") {
      return;
    }

    setNotif({ ...notif, open: !notif.open });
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
      <Snackbar
        open={open}
        anchorOrigin={{ vertical, horizontal }}
        autoHideDuration={5000}
        onClose={handleClose}
      >
        <Alert
          onClose={handleClose}
          severity={severity}
          variant="filled"
          sx={{ width: "100%" }}
        >
          {message}
        </Alert>
      </Snackbar>
      <ListHeader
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
