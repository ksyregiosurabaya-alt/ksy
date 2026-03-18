import { DataGrid, type GridRowsProp, type GridColDef } from "@mui/x-data-grid";
import { useEffect, useState } from "react";
import type { AxiosError } from "axios";
import { useLocation, useNavigate } from "react-router-dom";
import { Chip } from "@mui/material";
import { Layout } from "../../components/Layout";
import { ActionRow } from "../../components/ActionRow";
import { ContentHeader } from "../../components/ContentHeader";
import { ConfirmationDialog } from "../../components/ConfirmationDialog";
import { useSnackbar } from "../../context/Snackbar";
import { useLoading } from "../../context/Loading";
import type { Member } from "../../interfaces/member";
import api from "../../utils/api";
import { internalPath } from "../../constants/navigation";
import dayjs from "dayjs";
import { memberStatus } from "../../constants/member";

export default function Member() {
  const navigate = useNavigate();
  const location = useLocation();
  const { loading } = useLoading();
  const { showSnackbar } = useSnackbar();
  const authId = localStorage.getItem("userId");
  const successMessage = location.state?.successMessage;
  const [member, setMember] = useState<GridRowsProp>([]);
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
    { field: "name", headerName: "Nama", width: 150 },
    { field: "email", headerName: "Email", width: 150 },
    { field: "placeOfBirth", headerName: "Tempat Lahir", width: 125 },
    {
      field: "dateOfBirth",
      headerName: "Tanggal Lahir",
      width: 125,
      valueGetter: (_, row) =>
        dayjs(row.dateOfBirth).format("DD MMM YYYY") || "-",
    },
    { field: "address", headerName: "Alamat", width: 150 },
    { field: "phoneNumber", headerName: "No Telepon", width: 150 },
    {
      field: "joinDate",
      headerName: "Tanggal Bergabung",
      width: 125,
      valueGetter: (_, row) => dayjs(row.joinDate).format("DD MMM YYYY") || "-",
    },
    {
      field: "memberStatus",
      headerName: "Status Anggota",
      width: 150,
      valueFormatter: (value) => memberStatus[value],
      renderCell: (params) => (
        <Chip
          label={memberStatus[params.value as keyof typeof memberStatus]}
          color={params.value === "inaugurated" ? "success" : "default"}
          variant="filled"
          sx={{ fontWeight: "bold" }}
        />
      ),
    },
    { field: "position", headerName: "Jabatan & Area", width: 300 },
    {
      field: "createdBy",
      headerName: "Dibuat Oleh",
      valueGetter: (_, row) => row.createdBy?.name || "Sistem",
    },
    {
      field: "updatedBy",
      headerName: "Diperbaharui Oleh",
      valueGetter: (_, row) => row.updatedBy?.name || "-",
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
    fetchMember();
    if (successMessage) {
      showSnackbar(successMessage, "success");
      window.history.replaceState({}, document.title);
    }
  }, []);

  const fetchMember = async () => {
    try {
      const members = await api.get("/member");
      setMember(members.data);
    } catch (error) {
      const err = error as AxiosError<{ message: string }>;
      showSnackbar(err.message, "error");
    }
  };

  const handleEdit = (data: Member) => {
    navigate(`${internalPath}/member/edit/${data._id}`);
  };

  const handleView = (data: Member) => {
    navigate(`${internalPath}/member/view/${data._id}`);
  };

  const handleDelete = (id: string) => {
    setOpenDeleteDialog(true);
    setSelectedId(id);
  };

  const handleConfirmDelete = async () => {
    try {
      await api.patch(`/member/${selectedId}`, { updatedBy: authId });
      showSnackbar("Berhasil menghapus data anggota", "success");
      fetchMember();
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
        title="Daftar Anggota"
        isLink
        pathLink={`${internalPath}/member/add`}
      />
      <ConfirmationDialog
        open={openDeleteDialog}
        title="Hapus data"
        content="Apakah Anda yakin ingin menghapus data ini?"
        handleClose={() => setOpenDeleteDialog(false)}
        handleConfirm={handleConfirmDelete}
      />
      <DataGrid
        rows={member}
        columns={columns}
        getRowId={(row) => row._id}
        loading={loading}
        showToolbar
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
    </Layout>
  );
}
