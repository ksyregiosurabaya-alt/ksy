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
import { useLoading } from "../../context/Loading";
import type { MemberFormProps } from "../../interfaces/member";

export default function ViewMember() {
  const { loading } = useLoading();
  const { showSnackbar } = useSnackbar();
  const { id } = useParams<{ id: string }>();
  const [memberForm, setMemberForm] = useState<MemberFormProps>({
    email: "",
    name: "",
    password: "",
  });

  useEffect(() => {
    if (id) {
      fetchMemberData(id);
    }
  }, [id]);

  const fetchMemberData = async (id: string) => {
    try {
      const members = await api.get(`/member/${id}`);
      setMemberForm(members.data);
    } catch (error) {
      const err = error as AxiosError<{ message: string }>;
      showSnackbar(err.message, "error");
    }
  };

  return (
    <Layout>
      <ContentHeader title="Detail Anggota" />
      <Box
        className="flex flex-col gap-4 mt-4"
        component="form"
        autoComplete="off"
      >
        <TextField label="Nama" value={memberForm.name} disabled={true} />
        <TextField label="Email" value={memberForm.email} disabled={true} />
        <TextField
          label="Password"
          type="password"
          value={memberForm.password}
          disabled={true}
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
        </Box>
      </Box>
    </Layout>
  );
}
