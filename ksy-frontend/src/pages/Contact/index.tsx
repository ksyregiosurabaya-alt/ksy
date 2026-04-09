import { useEffect, useState } from "react";
import PrimaryLayout from "../../components/PrimaryLayout";
import api from "../../utils/api";
import type { AxiosError } from "axios";
import { useSnackbar } from "../../context/Snackbar";
import { StaticPageSkeleton } from "../../components/StaticPageSkeleton";

export default function Contact() {
  const { showSnackbar } = useSnackbar();
  const [htmlContent, setHtmlContent] = useState("");

  useEffect(() => {
    fetchContactData();
  }, []);

  const fetchContactData = async () => {
    try {
      const contactData = await api.get(`/public/static-page/contact`);
      setHtmlContent(contactData.data.content);
    } catch (error) {
      const err = error as AxiosError<{ message: string }>;
      showSnackbar(err.message, "error");
    }
  };

  return (
    <PrimaryLayout>
      {htmlContent ? (
        <div
          className="prose prose-img:inline-block flex flex-col justify-self-center w-full max-w-360 my-8 px-6 whitespace-pre-wrap"
          dangerouslySetInnerHTML={{ __html: htmlContent }}
        />
      ) : (
        <StaticPageSkeleton />
      )}
    </PrimaryLayout>
  );
}
