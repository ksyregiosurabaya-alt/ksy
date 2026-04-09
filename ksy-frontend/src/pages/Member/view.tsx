import { Box, TextField, Typography } from "@mui/material";
import { ContentHeader } from "../../components/ContentHeader";
import { Layout } from "../../components/Layout";
import { useEffect, useState } from "react";
import api from "../../utils/api";
import type { AxiosError } from "axios";
import { useParams } from "react-router-dom";
import { useSnackbar } from "../../context/Snackbar";
import { useLoading } from "../../context/Loading";
import type { MemberFormProps } from "../../interfaces/member";
import { ActionForm } from "../../components/ActionForm";
import dayjs from "dayjs";
import { PositionForm } from "../../components/PositionForm";
import { internalPath } from "../../constants/navigation";
import { memberStatus } from "../../constants/member";

export default function ViewMember() {
  const { loading } = useLoading();
  const { showSnackbar } = useSnackbar();
  const { id } = useParams<{ id: string }>();
  const [memberForm, setMemberForm] = useState<MemberFormProps>({
    email: "",
    name: "",
    password: "",
    placeOfBirth: "",
    dateOfBirth: "",
    address: "",
    phoneNumber: "",
    joinDate: "",
    memberStatus: "notInaugurated",
    positions: [],
    areas: [],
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
        <TextField label="Nama" value={memberForm.name} disabled />
        <TextField label="Email" value={memberForm.email} disabled />
        <TextField
          label="Password"
          type="password"
          value={memberForm.password}
          disabled
        />
        <TextField
          label="Tempat Lahir"
          value={memberForm.placeOfBirth}
          disabled
        />
        <TextField
          label="Tanggal Lahir"
          value={dayjs(memberForm.dateOfBirth).format("DD/MM/YYYY")}
          disabled
        />
        <TextField label="Alamat" value={memberForm.address} disabled />
        <TextField label="No Telepon" value={memberForm.phoneNumber} disabled />
        <TextField
          label="Tanggal Bergabung"
          value={dayjs(memberForm.joinDate).format("DD/MM/YYYY")}
          disabled
        />
        <TextField
          label="Status Anggota"
          value={memberStatus[memberForm.memberStatus]}
          disabled
        />
        <Box className="flex flex-row flex-nowrap items-center gap-4">
          <Typography variant="h5" component="h3" fontWeight="bold">
            Jabatan
          </Typography>
          <Typography>
            Satu anggota bisa memiliki lebih dari satu jabatan di area berbeda
          </Typography>
        </Box>
        {!!memberForm.positions.length &&
          memberForm.positions.map((position, index) => (
            <PositionForm
              key={index}
              positionValue={position}
              disabled
              areaValue={memberForm.areas[index]}
            />
          ))}
        <ActionForm
          backPath={`${internalPath}/member`}
          loading={loading}
          isEditable={false}
        />
      </Box>
    </Layout>
  );
}
