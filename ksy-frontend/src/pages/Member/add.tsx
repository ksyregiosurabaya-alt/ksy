import {
  Box,
  Button,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  TextField,
  Typography,
} from "@mui/material";
import { ContentHeader } from "../../components/ContentHeader";
import { Layout } from "../../components/Layout";
import { useState } from "react";
import api from "../../utils/api";
import type { AxiosError } from "axios";
import { useNavigate } from "react-router-dom";
import { useSnackbar } from "../../context/Snackbar";
import { useLoading } from "../../context/Loading";
import type { MemberFormProps, MemberStatus } from "../../interfaces/member";
import { ActionForm } from "../../components/ActionForm";
import { PasswordField } from "../../components/PasswordField";
import { memberStatusOptions } from "../../constants/member";
import { DatePicker } from "@mui/x-date-pickers";
import { PositionForm } from "../../components/PositionForm";
import AddIcon from "@mui/icons-material/Add";
import { internalPath } from "../../constants/navigation";
import { DateProvider } from "../../context/Date";

export default function AddMember() {
  const navigate = useNavigate();
  const { loading } = useLoading();
  const { showSnackbar } = useSnackbar();
  const authId = localStorage.getItem("userId");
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
  const isAddDisabled =
    memberForm.positions.length === 0 ||
    memberForm.areas.length === 0 ||
    memberForm.positions.some((position) => position === "") ||
    memberForm.areas.some((area) => area === "");

  const handleAddPosition = () => {
    setMemberForm({
      ...memberForm,
      positions: [...memberForm.positions, ""],
      areas: [...memberForm.areas, ""],
    });
  };

  const handleDeletePosition = (index: number) => {
    const newPositions = [...memberForm.positions];
    const newAreas = [...memberForm.areas];
    newPositions.splice(index, 1);
    newAreas.splice(index, 1);
    setMemberForm({ ...memberForm, positions: newPositions, areas: newAreas });
  };

  const handleChangePosition = (value: string, index: number) => {
    const newPositions = [...memberForm.positions];
    newPositions[index] = value;
    setMemberForm({ ...memberForm, positions: newPositions });
  };

  const handleChangeArea = (value: string, index: number) => {
    const newAreas = [...memberForm.areas];
    newAreas[index] = value;
    setMemberForm({ ...memberForm, areas: newAreas });
  };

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
    <DateProvider>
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
          <PasswordField
            disabled={loading}
            onChange={(event) =>
              setMemberForm({ ...memberForm, password: event.target.value })
            }
          />
          <TextField
            label="Tempat Lahir"
            disabled={loading}
            onChange={(event) =>
              setMemberForm({ ...memberForm, placeOfBirth: event.target.value })
            }
          />
          <DatePicker
            format="DD/MM/YYYY"
            label="Tanggal Lahir"
            onChange={(value) =>
              setMemberForm({
                ...memberForm,
                dateOfBirth: value ? value.format("YYYY-MM-DD") : "",
              })
            }
          />
          <TextField
            label="Alamat"
            disabled={loading}
            onChange={(event) =>
              setMemberForm({ ...memberForm, address: event.target.value })
            }
          />
          <TextField
            label="No Telepon"
            disabled={loading}
            value={memberForm.phoneNumber || ""}
            slotProps={{ htmlInput: { maxLength: 13 } }}
            inputMode="numeric"
            error={
              !!memberForm.phoneNumber &&
              !/^(08|628|\+628)[0-9]{8,11}$/.test(memberForm.phoneNumber)
            }
            helperText={
              memberForm.phoneNumber &&
              !/^(08|628|\+628)[0-9]{8,11}$/.test(memberForm.phoneNumber)
                ? "Format nomor telepon tidak valid"
                : ""
            }
            onChange={(event) => {
              const value = event.target.value;

              if (/^[0-9]*$/.test(value)) {
                setMemberForm({ ...memberForm, phoneNumber: value });
              }
            }}
          />
          <DatePicker
            format="DD/MM/YYYY"
            label="Tanggal Bergabung"
            slotProps={{
              textField: { required: true },
            }}
            onChange={(value) =>
              setMemberForm({
                ...memberForm,
                joinDate: value ? value.format("YYYY-MM-DD") : "",
              })
            }
          />
          <FormControl required>
            <InputLabel id="demo-simple-select-required-label">
              Status Anggota
            </InputLabel>
            <Select
              labelId="demo-simple-select-required-label"
              id="demo-simple-select-required"
              label="Status Anggota *"
              required
              onChange={(event) =>
                setMemberForm({
                  ...memberForm,
                  memberStatus: event.target.value as MemberStatus,
                })
              }
              value={memberForm.memberStatus}
            >
              {memberStatusOptions.map((option) => (
                <MenuItem key={option.value} value={option.value}>
                  {option.label}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
          <Box className="flex flex-row flex-nowrap items-center gap-4">
            <Typography variant="h5" component="h3" fontWeight="bold">
              Tambah Jabatan
            </Typography>
            <Typography>
              Satu anggota bisa memiliki lebih dari satu jabatan di area berbeda
            </Typography>
          </Box>
          <PositionForm
            firstPosition
            positionValue={memberForm.positions[0]}
            areaValue={memberForm.areas[0]}
            onChangePosition={handleChangePosition}
            onChangeArea={handleChangeArea}
          />
          {!!memberForm.positions.length &&
            memberForm.positions.map((position, index) => {
              return (
                index !== 0 && (
                  <PositionForm
                    key={index}
                    currentIndex={index}
                    positionValue={position}
                    areaValue={memberForm.areas[index]}
                    onChangePosition={handleChangePosition}
                    onChangeArea={handleChangeArea}
                    onDelete={() => handleDeletePosition(index)}
                  />
                )
              );
            })}
          <Button
            className="w-max"
            variant="contained"
            color="success"
            disabled={isAddDisabled}
            onClick={handleAddPosition}
            sx={{ mr: 1 }}
            startIcon={<AddIcon fontSize="small" />}
          >
            Tambah
          </Button>
          <ActionForm backPath={`${internalPath}/member`} loading={loading} />
        </Box>
      </Layout>
    </DateProvider>
  );
}
