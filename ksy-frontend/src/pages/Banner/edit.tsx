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
import { useNavigate, useParams } from "react-router-dom";
import { useSnackbar } from "../../context/Snackbar";
import { useLoading } from "../../context/Loading";
import type { BannerFormProps } from "../../interfaces/banner";
import { InputFileUpload } from "../../components/InputFileUpload";
import { ActionForm } from "../../components/ActionForm";
import { internalPath } from "../../constants/navigation";

export default function EditBanner() {
  const navigate = useNavigate();
  const { loading } = useLoading();
  const { showSnackbar } = useSnackbar();
  const authId = localStorage.getItem("userId");
  const { id } = useParams<{ id: string }>();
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
    if (id) {
      fetchBannerData(id);
    }
  }, [id]);

  const fetchTotalBanner = async () => {
    try {
      const banner = await api.get(`/banner/count`);
      setTotalBanner(banner.data);
    } catch (error) {
      const err = error as AxiosError<{ message: string }>;
      showSnackbar(err.response?.data.message || err.message, "error");
    }
  };

  const fetchBannerData = async (id: string) => {
    try {
      const banner = await api.get(`/banner/${id}`);

      setBannerForm(banner.data);
      setPreview(banner.data.imageUrl);
    } catch (error) {
      const err = error as AxiosError<{ message: string }>;
      showSnackbar(err.message, "error");
    }
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    try {
      if (!bannerForm.imageUrl) {
        showSnackbar("Wajib unggah gambar!", "error");
        return;
      }
      if (!bannerForm.order) {
        showSnackbar("Wajib pilih urutan!", "error");
        return;
      }

      const formData = new FormData();
      formData.append("title", bannerForm.title);
      formData.append("imageUrl", bannerForm.imageUrl);
      formData.append("order", bannerForm.order.toString());
      formData.append("updatedBy", authId || "");

      if (file) {
        formData.append("file", file);
      }

      await api.put(`/banner/${id}`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      navigate(`${internalPath}/banner`, {
        state: {
          successMessage: "Berhasil memperbaharui data banner",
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
      <ContentHeader title="Ubah Banner" />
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
          value={bannerForm.title}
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
            {Array.from({ length: totalBanner }, (_, index) => index + 1).map(
              (number) => (
                <MenuItem key={number} value={number}>
                  {number}
                </MenuItem>
              ),
            )}
          </Select>
        </FormControl>
        <ActionForm backPath={`${internalPath}/banner`} loading={loading} />
      </Box>
    </Layout>
  );
}
