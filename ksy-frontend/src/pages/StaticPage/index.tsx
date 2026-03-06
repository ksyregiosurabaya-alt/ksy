import { useEffect, useRef, useState } from "react";
import type { AxiosError } from "axios";
import { Layout } from "../../components/Layout";
import { ContentHeader } from "../../components/ContentHeader";
import { useSnackbar } from "../../context/Snackbar";
import { useLoading } from "../../context/Loading";
import api from "../../utils/api";
import type { Static } from "../../interfaces/static";
import type { RichTextEditorRef } from "mui-tiptap";
import { TextEditor } from "../../components/TextEditor";
import { Box, Button } from "@mui/material";
import Save from "@mui/icons-material/Save";

export default function StaticPage() {
  const { loading } = useLoading();
  const { showSnackbar } = useSnackbar();
  const authId = localStorage.getItem("userId");
  const aboutUsRef = useRef<RichTextEditorRef | null>(null);
  const contactUsRef = useRef<RichTextEditorRef | null>(null);
  const [staticPage, setStaticPage] = useState<Static[]>([]);

  useEffect(() => {
    fetchStaticPage();
  }, []);

  const fetchStaticPage = async () => {
    try {
      const staticPages = await api.get("/static-page");
      setStaticPage(staticPages.data);
    } catch (error) {
      const err = error as AxiosError<{ message: string }>;
      showSnackbar(err.message, "error");
    }
  };

  const getStaticPageContent = (key: string) => {
    return (
      staticPage.find((staticPage) => staticPage.key === key)?.content || ""
    );
  };

  const handleSubmitAboutUs = async (event: React.FormEvent) => {
    event.preventDefault();

    try {
      const aboutUsData =
        aboutUsRef.current?.editor?.getHTML() ?? getStaticPageContent("about");
      if (!aboutUsData) {
        showSnackbar("Wajib lengkapi isi konten Tentang Kami!", "error");
        return;
      }

      await api.put("/static-page/about", {
        content: aboutUsData,
        updatedBy: authId,
      });

      showSnackbar("Berhasil mengubah isi konten Tentang Kami", "success");
    } catch (error) {
      const err = error as AxiosError<{ message: string }>;
      showSnackbar(err.response?.data.message || err.message, "error");
    }
  };

  const handleSubmitContactUs = async (event: React.FormEvent) => {
    event.preventDefault();

    try {
      const contactUsData =
        contactUsRef.current?.editor?.getHTML() ??
        getStaticPageContent("contact");
      if (!contactUsData) {
        showSnackbar("Wajib lengkapi isi konten Kontak Kami!", "error");
        return;
      }

      await api.put("/static-page/contact", {
        content: contactUsData,
        updatedBy: authId,
      });

      showSnackbar("Berhasil mengubah isi konten Kontak Kami", "success");
    } catch (error) {
      const err = error as AxiosError<{ message: string }>;
      showSnackbar(err.response?.data.message || err.message, "error");
    }
  };

  return (
    <Layout>
      <ContentHeader title="Halaman Statis" isLink />
      <TextEditor
        title="Tentang Kami *"
        ref={aboutUsRef}
        content={getStaticPageContent("about")}
      />
      <Box className="flex justify-end gap-4 mt-4">
        <Button
          color="success"
          variant="contained"
          loading={loading}
          disabled={loading}
          startIcon={<Save />}
          onClick={handleSubmitAboutUs}
        >
          Simpan
        </Button>
      </Box>
      <TextEditor
        title="Kontak Kami *"
        ref={contactUsRef}
        content={getStaticPageContent("contact")}
      />
      <Box className="flex justify-end gap-4 mt-4">
        <Button
          color="success"
          variant="contained"
          loading={loading}
          disabled={loading}
          startIcon={<Save />}
          onClick={handleSubmitContactUs}
        >
          Simpan
        </Button>
      </Box>
    </Layout>
  );
}
