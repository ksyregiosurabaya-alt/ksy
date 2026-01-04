import { Box, Button, TextField } from "@mui/material";
import { ContentHeader } from "../../components/ContentHeader";
import { Layout } from "../../components/Layout";
import { useEffect, useState } from "react";
import { ArrowBackIosNew } from "@mui/icons-material";
import api from "../../utils/api";
import { internalPath } from "../../utils/constants";
import type { AxiosError } from "axios";
import { Link, useParams } from "react-router-dom";
import { useSnackbar } from "../../context/Snackbar";
import type { UserFormProps } from "../../interfaces/user";
import { useLoading } from "../../context/Loading";

export default function ViewUser() {
  const { loading } = useLoading();
  const { showSnackbar } = useSnackbar();
  const { id } = useParams<{ id: string }>();
  const [userForm, setUserForm] = useState<UserFormProps>({
    username: "",
    name: "",
    password: "",
  });

  useEffect(() => {
    if (id) {
      fetchUserData(id);
    }
  }, [id]);

  const fetchUserData = async (id: string) => {
    try {
      const users = await api.get(`/user/${id}`);
      setUserForm(users.data);
    } catch (error) {
      const err = error as AxiosError<{ message: string }>;
      showSnackbar(err.message, "error");
    }
  };

  return (
    <Layout>
      <ContentHeader title="Detail Pengguna" />
      <Box
        className="flex flex-col gap-4 mt-4"
        component="form"
        autoComplete="off"
      >
        <TextField label="Nama" value={userForm.name} disabled={true} />
        <TextField label="Username" value={userForm.username} disabled={true} />
        <TextField
          label="Password"
          type="password"
          value={userForm.password}
          disabled={true}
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
        </Box>
      </Box>
    </Layout>
  );
}
