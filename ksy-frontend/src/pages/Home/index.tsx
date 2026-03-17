import { useEffect, useState } from "react";
import PrimaryLayout from "../../components/PrimaryLayout";
import type { AxiosError } from "axios";
import api from "../../utils/api";
import { useSnackbar } from "../../context/Snackbar";
import { Slider } from "../../components/Slider";
import Button from "@mui/material/Button";
import { Link } from "react-router-dom";
import { BannerSkeleton } from "../../components/BannerSkeleton";
import type { Content } from "../../interfaces/content";
import { aboutPath, contentPath } from "../../constants/navigation";
import { contentType } from "../../constants/content";
import { Card } from "../../components/Card";
import HighlightContentSkeleton from "../../components/HighlightContentSkeleton";

export default function Home() {
  const { showSnackbar } = useSnackbar();
  const [banner, setBanner] = useState<string[]>([]);
  const [newestContent, setNewestContent] = useState<Content[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchBanner();
    fetchContent();
  }, []);

  const fetchBanner = async () => {
    try {
      setLoading(true);
      const bannerData = await api.get(`/public/banner`);
      const imageUrls = bannerData.data.map(
        (banner: { imageUrl: string }) => banner.imageUrl,
      );
      setBanner(imageUrls);
    } catch (error) {
      const err = error as AxiosError<{ message: string }>;
      showSnackbar(err.message, "error");
    } finally {
      setLoading(false);
    }
  };

  const fetchContent = async () => {
    try {
      setLoading(true);
      const contentData = await api.get(`/public/content/newest`);
      setNewestContent(contentData.data);
    } catch (error) {
      const err = error as AxiosError<{ message: string }>;
      showSnackbar(err.message, "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <PrimaryLayout background="transparent">
      <div className="relative">
        {banner.length > 0 ? <Slider imageUrls={banner} /> : <BannerSkeleton />}
        <div className="flex flex-col justify-self-center w-full max-w-360 px-6 text-white absolute top-[40%]">
          <h1 className="text-3xl md:text-5xl">Selamat Datang !</h1>
          <p className="md:text-2xl max-w-138 leading-relaxed my-4 md:my-8">
            Bergabunglah dengan <b>Komunitas Sahabat Yesus Surabaya</b> dan
            dapatkan inspirasi rohani setiap hari
          </p>
          <Button
            component={Link}
            to={aboutPath}
            className="w-max"
            color="primary"
            style={{ borderRadius: "100px" }}
            variant="contained"
            size="large"
          >
            PELAJARI LEBIH LANJUT
          </Button>
        </div>
      </div>
      <div className="flex flex-col justify-self-center w-full max-w-360 px-6 mb-10">
        <h2 className="text-2xl md:text-[40px] text-center mt-10 mb-6">
          Sekilas Tentang KSY
        </h2>
        <div className="flex flex-col md:flex-row gap-10 items-center">
          <img
            src="/summary-ksy.png"
            alt="Sekilas Tentang KSY"
            className="w-37.5 h-37.5 md:w-75 md:h-75"
          />
          <div className="flex flex-col gap-10">
            <p className="leading-relaxed text-justify">
              Komunitas Sahabat Yesus (KSY) berdiri tahun <b>2004</b> di Pusat
              Spiritualitas Awam (PSA) Klaten, Jawa Tengah, lalu berkembang ke
              berbagai keuskupan seperti Semarang, Jakarta, Bogor, Surabaya,
              Batam, dan Kupang. Di Keuskupan Surabaya, KSY hadir sejak{" "}
              <b>2009</b> dan tersebar di Surabaya, Sidoarjo, dan sekitarnya.
              KSY adalah komunitas kader yang saling meneguhkan agar anggota
              dapat melayani Gereja sesuai talenta, minat, dan kemampuan demi
              sesama dan Tuhan, dengan semangat AMDG (Ad Maiorem Dei Gloriam)
            </p>
            <Button
              component={Link}
              to={aboutPath}
              className="w-full md:w-max"
              color="secondary"
              style={{ borderRadius: "100px" }}
              variant="contained"
              size="large"
            >
              BACA SELENGKAPNYA
            </Button>
          </div>
        </div>
      </div>
      {loading ? (
        <div className="flex flex-col justify-self-center w-full max-w-360 px-10 md:px-6 mb-15">
          <HighlightContentSkeleton />
        </div>
      ) : (
        newestContent.length > 0 && (
          <div className="flex flex-col justify-self-center w-full max-w-360 px-10 md:px-6 mb-15">
            <h2 className="text-2xl md:text-[40px] text-center mt-10 mb-6">
              Terbaru di KSY
            </h2>
            <div className="flex gap-6 overflow-x-auto pb-4 -mx-10 px-6 md:grid md:grid-cols-[repeat(auto-fit,minmax(200px,1fr))] md:gap-8 md:overflow-visible md:mx-0 md:px-0 mb-10 justify-items-center">
              {newestContent.map((content) => (
                <Card
                  key={content.title}
                  imageUrl={content.coverUrl}
                  imageAlt={content.title}
                  type={contentType[content.type]}
                  title={content.title}
                  pathLink={`${contentPath}/${content._id}`}
                  buttonText="BACA KONTEN"
                />
              ))}
            </div>
            <Button
              component={Link}
              to={contentPath}
              className="w-full md:w-max self-center"
              color="secondary"
              style={{ borderRadius: "100px" }}
              variant="contained"
              size="large"
            >
              LIHAT SEMUA KONTEN
            </Button>
          </div>
        )
      )}
    </PrimaryLayout>
  );
}
