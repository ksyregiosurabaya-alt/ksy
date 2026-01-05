import { Box, Button, TextField } from "@mui/material";
import { ContentHeader } from "../../components/ContentHeader";
import { Layout } from "../../components/Layout";
import { useState } from "react";
import { ArrowBackIosNew, Save } from "@mui/icons-material";
import api from "../../utils/api";
import { internalPath } from "../../utils/constants";
import type { AxiosError } from "axios";
import { Link, useNavigate } from "react-router-dom";
import { useSnackbar } from "../../context/Snackbar";
import type { UserFormProps } from "../../interfaces/user";
import { useLoading } from "../../context/Loading";

export default function AddUser() {
  const navigate = useNavigate();
  const { loading } = useLoading();
  const { showSnackbar } = useSnackbar();
  const authId = localStorage.getItem("userId");
  const [userForm, setUserForm] = useState<UserFormProps>({
    username: "",
    name: "",
    password: "",
  });

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    try {
      await api.post("/user", { ...userForm, createdBy: authId });

      navigate(`${internalPath}/user`, {
        state: {
          successMessage: "Berhasil menambahkan pengguna baru",
        },
      });
    } catch (error) {
      const err = error as AxiosError<{ message: string }>;
      showSnackbar(err.response?.data.message || err.message, "error");
    }
  };

  return (
    <Layout>
      <ContentHeader title="Tambah Pengguna" />
      <Box
        className="flex flex-col gap-4 mt-4"
        component="form"
        autoComplete="off"
        onSubmit={handleSubmit}
      >
        <TextField
          label="Nama"
          required
          disabled={loading}
          onChange={(event) =>
            setUserForm({ ...userForm, name: event.target.value })
          }
        />
        <TextField
          label="Username"
          required
          disabled={loading}
          onChange={(event) =>
            setUserForm({ ...userForm, username: event.target.value })
          }
        />
        <TextField
          label="Kata Sandi"
          type="password"
          required
          disabled={loading}
          onChange={(event) =>
            setUserForm({ ...userForm, password: event.target.value })
          }
        />
        <Box className="flex justify-end gap-4 mt-4">
          <Button
            component={Link}
            to={`${internalPath}/user`}
            variant="contained"
            startIcon={<ArrowBackIosNew />}
            sx={{ bgcolor: "info.dark" }}
            disabled={loading}
          >
            Kembali
          </Button>
          <Button
            color="success"
            variant="contained"
            type="submit"
            loading={loading}
            disabled={loading}
            startIcon={<Save />}
          >
            Simpan
          </Button>
        </Box>
      </Box>
    </Layout>
  );
}
