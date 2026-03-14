import {
  Box,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  TextField,
  Typography,
} from "@mui/material";
import { ContentHeader } from "../../components/ContentHeader";
import { Layout } from "../../components/Layout";
import { useEffect, useState } from "react";
import api from "../../utils/api";
import type { AxiosError } from "axios";
import { useNavigate } from "react-router-dom";
import { useSnackbar } from "../../context/Snackbar";
import { useLoading } from "../../context/Loading";
import type { BannerFormProps } from "../../interfaces/banner";
import { InputFileUpload } from "../../components/InputFileUpload";
import { ActionForm } from "../../components/ActionForm";
import { internalPath } from "../../constants/navigation";

export default function AddBanner() {
  const navigate = useNavigate();
  const { loading } = useLoading();
  const { showSnackbar } = useSnackbar();
  const authId = localStorage.getItem("userId");
  const [bannerForm, setBannerForm] = useState<BannerFormProps>({
    title: "",
    imageUrl: "",
    order: 0,
  });
  const [totalBanner, setTotalBanner] = useState<number>(1);
  const [preview, setPreview] = useState<string | null>(null);
  const [file, setFile] = useState<File | null>(null);

  useEffect(() => {
    fetchTotalBanner();
  }, []);

  const fetchTotalBanner = async () => {
    try {
      const banner = await api.get(`/banner/count`);
      setTotalBanner(banner.data);
    } catch (error) {
      const err = error as AxiosError<{ message: string }>;
      showSnackbar(err.response?.data.message || err.message, "error");
    }
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    try {
      if (!file) {
        showSnackbar("Wajib unggah gambar!", "error");
        return;
      }
      if (!bannerForm.order) {
        showSnackbar("Wajib pilih urutan!", "error");
        return;
      }

      const formData = new FormData();
      formData.append("title", bannerForm.title);
      formData.append("order", bannerForm.order.toString());
      formData.append("createdBy", authId || "");

      if (file) {
        formData.append("file", file);
      }

      await api.post("/banner", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      navigate(`${internalPath}/banner`, {
        state: {
          successMessage: "Berhasil menambahkan banner baru",
        },
      });
    } catch (error) {
      const err = error as AxiosError<{ message: string }>;
      showSnackbar(err.response?.data.message || err.message, "error");
    }
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files) {
      const uploadedFile = event.target.files[0];
      setFile(uploadedFile);

      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(uploadedFile);
    }
  };

  const handleCancelUpload = () => {
    setFile(null);
    setPreview(null);
  };

  return (
    <Layout>
      <ContentHeader title="Tambah Banner" />
      <Box
        className="flex flex-col gap-4 mt-4"
        component="form"
        autoComplete="off"
        onSubmit={handleSubmit}
      >
        <TextField
          label="Judul"
          required
          disabled={loading}
          onChange={(event) =>
            setBannerForm({ ...bannerForm, title: event.target.value })
          }
        />
        <Typography fontWeight="bold">Gambar *</Typography>
        <Box className="w-100 md:w-[30%]">
          <InputFileUpload
            preview={preview}
            handleFileChange={handleFileChange}
            handleCancelUpload={handleCancelUpload}
          />
        </Box>
        <FormControl required>
          <InputLabel id="demo-simple-select-required-label">Urutan</InputLabel>
          <Select
            labelId="demo-simple-select-required-label"
            id="demo-simple-select-required"
            label="Urutan *"
            value={bannerForm.order}
            required
            onChange={(event) =>
              setBannerForm({
                ...bannerForm,
                order: parseInt(event.target.value as any),
              })
            }
          >
            {Array.from(
              { length: totalBanner + 1 },
              (_, index) => index + 1,
            ).map((number) => (
              <MenuItem key={number} value={number}>
                {number}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
        <ActionForm backPath={`${internalPath}/banner`} loading={loading} />
      </Box>
    </Layout>
  );
}
