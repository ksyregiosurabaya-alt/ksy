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
import { internalPath } from "../../utils/constants";
import type { AxiosError } from "axios";
import { useParams } from "react-router-dom";
import { useSnackbar } from "../../context/Snackbar";
import { useLoading } from "../../context/Loading";
import type { BannerFormProps } from "../../interfaces/banner";
import { ActionForm } from "../../components/ActionForm";

export default function EditBanner() {
  const { loading } = useLoading();
  const { showSnackbar } = useSnackbar();
  const { id } = useParams<{ id: string }>();
  const [bannerForm, setBannerForm] = useState<BannerFormProps>({
    title: "",
    imageUrl: "",
    order: 0,
  });
  const [totalBanner, setTotalBanner] = useState<number>(1);
  const [preview, setPreview] = useState<string | null>(null);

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

  return (
    <Layout>
      <ContentHeader title="Detail Banner" />
      <Box
        className="flex flex-col gap-4 mt-4"
        component="form"
        autoComplete="off"
      >
        <TextField
          label="Judul"
          required
          disabled
          value={bannerForm.title}
          onChange={(event) =>
            setBannerForm({ ...bannerForm, title: event.target.value })
          }
        />
        <Typography fontWeight="bold">Gambar *</Typography>
        <Box className="w-100 md:w-[30%]">
          {preview && (
            <Box className="h-75" component="img" src={preview} alt="Preview" />
          )}
        </Box>
        <FormControl required disabled>
          <InputLabel id="demo-simple-select-required-label">Urutan</InputLabel>
          <Select
            labelId="demo-simple-select-required-label"
            id="demo-simple-select-required"
            label="Urutan *"
            value={bannerForm.order}
            required
            disabled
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
              )
            )}
          </Select>
        </FormControl>
        <ActionForm
          backPath={`${internalPath}/banner`}
          loading={loading}
          isEditable={false}
        />
      </Box>
    </Layout>
  );
}
