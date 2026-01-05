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
import { useLoading } from "../../context/Loading";
import type { MemberFormProps } from "../../interfaces/member";

export default function AddMember() {
  const navigate = useNavigate();
  const { loading } = useLoading();
  const { showSnackbar } = useSnackbar();
  const authId = localStorage.getItem("userId");
  const [memberForm, setMemberForm] = useState<MemberFormProps>({
    email: "",
    name: "",
    password: "",
  });

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    try {
      await api.post("/member", { ...memberForm, createdBy: authId });

      navigate(`${internalPath}/member`, {
        state: {
          successMessage: "Berhasil menambahkan anggota baru",
        },
      });
    } catch (error) {
      const err = error as AxiosError<{ message: string }>;
      showSnackbar(err.response?.data.message || err.message, "error");
    }
  };

  return (
    <Layout>
      <ContentHeader title="Tambah Anggota" />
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
            setMemberForm({ ...memberForm, name: event.target.value })
          }
        />
        <TextField
          label="Email"
          required
          type="email"
          disabled={loading}
          onChange={(event) =>
            setMemberForm({ ...memberForm, email: event.target.value })
          }
        />
        <TextField
          label="Kata Sandi"
          type="password"
          required
          disabled={loading}
          onChange={(event) =>
            setMemberForm({ ...memberForm, password: event.target.value })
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
