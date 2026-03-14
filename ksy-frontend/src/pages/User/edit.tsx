import { Box, TextField } from "@mui/material";
import { ContentHeader } from "../../components/ContentHeader";
import { Layout } from "../../components/Layout";
import { useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import type { UserFormProps } from "../../interfaces/user";
import api from "../../utils/api";
import type { AxiosError } from "axios";
import { useSnackbar } from "../../context/Snackbar";
import { useLoading } from "../../context/Loading";
import { ActionForm } from "../../components/ActionForm";
import { internalPath } from "../../constants/navigation";

export default function EditUser() {
  const navigate = useNavigate();
  const { loading } = useLoading();
  const authId = localStorage.getItem("userId");
  const { id } = useParams<{ id: string }>();
  const { showSnackbar } = useSnackbar();
  const [userForm, setUserForm] = useState<UserFormProps>({
    username: "",
    name: "",
    password: "",
    confirmPassword: "",
  });
  const isPasswordMismatch =
    !!userForm.confirmPassword &&
    userForm.password !== userForm.confirmPassword;

  useEffect(() => {
    if (id) {
      fetchUserData(id);
    }
  }, [id]);

  const fetchUserData = async (id: string) => {
    try {
      const users = await api.get(`/user/${id}`);
      const { username, name } = users.data;
      setUserForm({ ...userForm, username, name });
    } catch (error) {
      const err = error as AxiosError<{ message: string }>;
      showSnackbar(err.message, "error");
    }
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    try {
      const payload: {
        name: string;
        username: string;
        password?: string;
      } = {
        name: userForm.name,
        username: userForm.username,
      };
      if (userForm.password && userForm.password.trim() !== "") {
        payload.password = userForm.password;
      }

      await api.put(`/user/${id}`, { ...payload, updatedBy: authId });

      navigate(`${internalPath}/user`, {
        state: {
          successMessage: "Berhasil memperbaharui data pengguna",
        },
      });
    } catch (error) {
      const err = error as AxiosError<{ message: string }>;
      showSnackbar(err.response?.data.message || err.message, "error");
    }
  };

  return (
    <Layout>
      <ContentHeader title="Ubah Pengguna" />
      <Box
        className="flex flex-col gap-4 mt-4"
        component="form"
        autoComplete="off"
        onSubmit={handleSubmit}
      >
        <TextField
          label="Nama"
          required
          value={userForm.name}
          disabled={loading}
          onChange={(event) =>
            setUserForm({ ...userForm, name: event.target.value })
          }
        />
        <TextField
          label="Username"
          required
          value={userForm.username}
          disabled={loading}
          onChange={(event) =>
            setUserForm({ ...userForm, username: event.target.value })
          }
        />
        <TextField
          label="Kata Sandi"
          type="password"
          error={isPasswordMismatch}
          disabled={loading}
          onChange={(event) =>
            setUserForm({ ...userForm, password: event.target.value })
          }
        />
        <TextField
          label="Konfirmasi Kata Sandi"
          type="password"
          error={isPasswordMismatch}
          helperText={isPasswordMismatch && "Kata sandi tidak cocok"}
          disabled={loading}
          onChange={(event) =>
            setUserForm({ ...userForm, confirmPassword: event.target.value })
          }
        />
        <ActionForm backPath={`${internalPath}/user`} loading={loading} />
      </Box>
    </Layout>
  );
}
