import { useEffect, useState } from "react";
import PrimaryLayout from "../../components/PrimaryLayout";
import type { AxiosError } from "axios";
import api from "../../utils/api";
import { useSnackbar } from "../../context/Snackbar";
import { ContentCategoryItem } from "../../components/ContentCategoryItem";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { PaginationPage } from "../../components/PaginationPage";
import { ContentCard } from "../../components/ContentCard";
import type { Content } from "../../interfaces/content";
import { ScrollToTopButton } from "../../components/ScrollToTopButton";
import { contentType } from "../../constants/content";
import ContentSkeleton from "../../components/ContentSkeleton";
import ContentSkeletonMobile from "../../components/ContentSkeletonMobile";

export default function ContentList() {
  const { showSnackbar } = useSnackbar();
  const [contents, setContent] = useState<Content[]>([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [openFilter, setOpenFilter] = useState(false);
  const [totalPages, setTotalPages] = useState(1);
  const [types, setTypes] = useState([]);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    fetchContent();
    window.scrollTo({ top: 0 });
  }, [page, filter]);

  const fetchContent = async () => {
    if (page === 0) {
      return;
    }

    try {
      setLoading(true);
      const contentData = await api.get("/public/content", {
        params: {
          page: page,
          limit: 10,
          type: filter,
        },
      });

      setContent(contentData.data.contents);
      setTotalPages(contentData.data.totalPages);
      setTypes(contentData.data.typeCounts);
    } catch (error) {
      const err = error as AxiosError<{ message: string }>;
      showSnackbar(err.message, "error");
    } finally {
      setLoading(false);
    }
  };

  const handleFilter = (newFilter: string) => {
    setFilter(newFilter);
  };

  return (
    <PrimaryLayout background="transparent">
      <img
        src="/banner-content.png"
        alt="Banner Konten"
        className="h-75 md:h-100 w-full object-cover"
      />
      <div className="flex flex-col justify-self-center w-full max-w-360 px-6 mb-10">
        <h1 className="text-2xl md:text-[40px] font-coiny text-center mt-10 mb-6">
          Konten Terbaru
        </h1>
        <p className="leading-relaxed text-justify">
          Konten terbaru Komunitas Sahabat Yesus (KSY) menghadirkan latihan
          rohani, berita komunitas, dan renungan iman yang membantu memperdalam
          kehidupan Kristiani. Setiap konten disajikan untuk mendukung
          pertumbuhan iman serta mempererat kebersamaan dalam komunitas.
        </p>
      </div>
      {loading ? (
        <>
          <div className="md:hidden">
            <ContentSkeletonMobile />
          </div>
          <div className="hidden md:block">
            <ContentSkeleton />
          </div>
        </>
      ) : (
        <div className="max-w-360 px-6 mx-auto grid grid-cols-1 md:grid-cols-[260px_1fr] gap-8">
          <div className="hidden md:block">
            <div className="sticky top-30 rounded-[10px] shadow-lg overflow-hidden h-fit">
              <div className="bg-[#F4BD63] font-bold px-6 py-4">
                FILTER KATEGORI
              </div>

              <div className="divide-y">
                {types.map((type: { name: string; count: number }) => (
                  <ContentCategoryItem
                    key={type.name}
                    keyType={type.name}
                    name={contentType[type.name]}
                    count={type.count}
                    isActive={type.name === filter}
                    handleFilter={handleFilter}
                  />
                ))}
              </div>
            </div>
          </div>
          <div className="md:hidden">
            <button
              onClick={() => setOpenFilter(!openFilter)}
              className="w-full bg-[#F4BD63] px-6 py-3 rounded-full font-semibold flex justify-between items-center"
            >
              FILTER KATEGORI
              <ExpandMoreIcon
                className={`transition-transform duration-300 ${
                  openFilter ? "rotate-180" : ""
                }`}
              />
            </button>

            <div
              className={`bg-white rounded-xl shadow-md overflow-hidden transition-all duration-300 ease-in-out
      ${openFilter ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}
    `}
            >
              {types.map((type: { name: string; count: number }) => (
                <ContentCategoryItem
                  key={type.name}
                  keyType={type.name}
                  name={contentType[type.name]}
                  count={type.count}
                  isActive={type.name === filter}
                  handleFilter={handleFilter}
                />
              ))}
            </div>
          </div>

          <div>
            <div className="flex flex-col gap-10">
              {contents.map((content) => (
                <ContentCard key={content._id} content={content} />
              ))}
            </div>
            <div className="justify-self-center my-10">
              <PaginationPage
                page={page}
                totalPages={totalPages}
                setPage={setPage}
              />
            </div>
          </div>
        </div>
      )}
      <ScrollToTopButton />
    </PrimaryLayout>
  );
}
