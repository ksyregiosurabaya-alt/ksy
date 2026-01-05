import { Box, Button, TextField } from "@mui/material";
import { ContentHeader } from "../../components/ContentHeader";
import { Layout } from "../../components/Layout";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowBackIosNew, Save } from "@mui/icons-material";
import { internalPath } from "../../utils/constants";
import { useEffect, useState } from "react";
import api from "../../utils/api";
import type { AxiosError } from "axios";
import { useSnackbar } from "../../context/Snackbar";
import { useLoading } from "../../context/Loading";
import type { MemberFormProps } from "../../interfaces/member";

export default function EditMember() {
  const navigate = useNavigate();
  const { loading } = useLoading();
  const authId = localStorage.getItem("userId");
  const { id } = useParams<{ id: string }>();
  const { showSnackbar } = useSnackbar();
  const [memberForm, setMemberForm] = useState<MemberFormProps>({
    email: "",
    name: "",
    password: "",
    confirmPassword: "",
  });
  const isPasswordMismatch =
    !!memberForm.confirmPassword &&
    memberForm.password !== memberForm.confirmPassword;

  useEffect(() => {
    if (id) {
      fetchMemberData(id);
    }
  }, [id]);

  const fetchMemberData = async (id: string) => {
    try {
      const members = await api.get(`/member/${id}`);
      const { email, name } = members.data;
      setMemberForm({ ...memberForm, email, name });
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
        email: string;
        password?: string;
      } = {
        name: memberForm.name,
        email: memberForm.email,
      };
      if (memberForm.password && memberForm.password.trim() !== "") {
        payload.password = memberForm.password;
      }

      await api.put(`/member/${id}`, { ...payload, updatedBy: authId });

      navigate(`${internalPath}/member`, {
        state: {
          successMessage: "Berhasil memperbaharui data anggota",
        },
      });
    } catch (error) {
      const err = error as AxiosError<{ message: string }>;
      showSnackbar(err.response?.data.message || err.message, "error");
    }
  };

  return (
    <Layout>
      <ContentHeader title="Ubah Anggota" />
      <Box
        className="flex flex-col gap-4 mt-4"
        component="form"
        autoComplete="off"
        onSubmit={handleSubmit}
      >
        <TextField
          label="Nama"
          required
          value={memberForm.name}
          disabled={loading}
          onChange={(event) =>
            setMemberForm({ ...memberForm, name: event.target.value })
          }
        />
        <TextField
          label="Email"
          required
          type="email"
          value={memberForm.email}
          disabled={loading}
          onChange={(event) =>
            setMemberForm({ ...memberForm, email: event.target.value })
          }
        />
        <TextField
          label="Kata Sandi"
          type="password"
          error={isPasswordMismatch}
          disabled={loading}
          onChange={(event) =>
            setMemberForm({ ...memberForm, password: event.target.value })
          }
        />
        <TextField
          label="Konfirmasi Kata Sandi"
          type="password"
          error={isPasswordMismatch}
          helperText={isPasswordMismatch && "Kata sandi tidak cocok"}
          disabled={loading}
          onChange={(event) =>
            setMemberForm({
              ...memberForm,
              confirmPassword: event.target.value,
            })
          }
        />
        <Box className="flex justify-end gap-4 mt-4">
          <Button
            component={Link}
            to={`${internalPath}/member`}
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
            disabled={
              (memberForm.password && !memberForm.confirmPassword) ||
              isPasswordMismatch ||
              loading
            }
            startIcon={<Save />}
          >
            Simpan
          </Button>
        </Box>
      </Box>
    </Layout>
  );
}
