import { Box, TextField } from "@mui/material";
import { ContentHeader } from "../../components/ContentHeader";
import { Layout } from "../../components/Layout";
import { useState } from "react";
import api from "../../utils/api";
import type { AxiosError } from "axios";
import { useNavigate } from "react-router-dom";
import { useSnackbar } from "../../context/Snackbar";
import type { UserFormProps } from "../../interfaces/user";
import { useLoading } from "../../context/Loading";
import { ActionForm } from "../../components/ActionForm";
import { internalPath } from "../../constants/navigation";
import { PasswordField } from "../../components/PasswordField";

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
        <PasswordField
          disabled={loading}
          required
          onChange={(event) =>
            setUserForm({ ...userForm, password: event.target.value })
          }
        />
        <ActionForm backPath={`${internalPath}/user`} loading={loading} />
      </Box>
    </Layout>
  );
}
