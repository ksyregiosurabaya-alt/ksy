import { useEffect, useState } from "react";
import PrimaryLayout from "../../components/PrimaryLayout";
import type { AxiosError } from "axios";
import api from "../../utils/api";
import { useSnackbar } from "../../context/Snackbar";
import { Link, useParams } from "react-router-dom";
import dayjs from "dayjs";
import Button from "@mui/material/Button";
import { contentPath } from "../../constants/navigation";
import type { Content } from "../../interfaces/content";
import ContentDetailSkeleton from "../../components/ContentDetailSkeleton";

export default function ContentDetail() {
  const { id } = useParams();
  const { showSnackbar } = useSnackbar();
  const [contentDetails, setContentDetails] = useState<Content | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchContentById(id);
  }, [id]);

  const fetchContentById = async (id?: string) => {
    try {
      setLoading(true);
      const contentDetail = await api.get(`/public/content/${id}`);
      setContentDetails(contentDetail.data);
    } catch (error) {
      const err = error as AxiosError<{ message: string }>;
      showSnackbar(err.message, "error");
    } finally {
      setLoading(false);
    }
  };
  return (
    <PrimaryLayout background="transparent">
      {loading ? (
        <div className="p-10">
          <ContentDetailSkeleton />
        </div>
      ) : (
        <>
          <img
            src={contentDetails?.coverUrl}
            alt="Banner Konten"
            className="h-75 md:h-100 w-full object-cover"
          />

          <div className="flex flex-col justify-self-center w-full max-w-360 px-6 mb-10">
            <div className="flex flex-col mt-6">
              <h1 className="text-2xl md:text-[40px]">
                {contentDetails?.title}
              </h1>
              <div className="flex flex-col md:flex-row justify-between">
                <p>Pengarang: {contentDetails?.author || "-"}</p>
                <p>
                  Diposting pada:{" "}
                  {dayjs(contentDetails?.updatedAt).format("DD MMMM YYYY") ||
                    "-"}
                </p>
              </div>
            </div>
            <div className="bg-[#f2f2f2] my-10 rounded-[10px]">
              {contentDetails ? (
                <div
                  className="prose prose-img:inline-block flex flex-col justify-self-center w-full max-w-360 p-6 whitespace-pre-wrap"
                  dangerouslySetInnerHTML={{ __html: contentDetails.content }}
                />
              ) : (
                <div className="p-6">Tidak ada konten</div>
              )}
            </div>
            <div className="flex justify-center w-full">
              <Button
                component={Link}
                to={contentPath}
                className="w-full md:w-max"
                color="secondary"
                style={{ borderRadius: "100px" }}
                variant="contained"
                size="large"
              >
                KEMBALI
              </Button>
            </div>
          </div>
        </>
      )}
    </PrimaryLayout>
  );
}
