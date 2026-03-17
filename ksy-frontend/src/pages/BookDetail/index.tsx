import { useEffect, useState } from "react";
import PrimaryLayout from "../../components/PrimaryLayout";
import type { AxiosError } from "axios";
import api from "../../utils/api";
import { useSnackbar } from "../../context/Snackbar";
import type { Book, BookPage } from "../../interfaces/book";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import dayjs from "dayjs";
import { StaticPageSkeleton } from "../../components/StaticPageSkeleton";
import Button from "@mui/material/Button";
import { bookPath, memberLoginPath } from "../../constants/navigation";
import { isMemberAuthenticated } from "../../utils/auth";
import { PaginationPage } from "../../components/PaginationPage";

export default function BookDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { showSnackbar } = useSnackbar();
  const [bookDetails, setBookDetails] = useState<Book | null>(null);
  const [bookPage, setBookPage] = useState<BookPage>();
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    if (!isMemberAuthenticated()) {
      navigate(memberLoginPath, {
        state: { from: location.pathname + location.search },
        replace: true,
      });
    }
  }, [navigate, location]);

  useEffect(() => {
    fetchBookById(id);
    window.scrollTo({ top: 0 });
  }, [id, page]);

  const fetchBookById = async (id?: string) => {
    if (page === 0) {
      return;
    }

    try {
      setLoading(true);
      const bookDetail = await api.get(`/public/book/${id}`);
      setBookDetails(bookDetail.data);
      fetchBookPageByBookId(bookDetail.data._id);
    } catch (error) {
      const err = error as AxiosError<{ message: string }>;
      showSnackbar(err.message, "error");
    } finally {
      setLoading(false);
    }
  };

  const fetchBookPageByBookId = async (bookId?: string) => {
    if (page === 0) {
      return;
    }

    try {
      setLoading(true);
      const bookPageDetail = await api.get(`/public/book/pages/${bookId}`, {
        params: { page },
      });
      setBookPage(bookPageDetail.data.bookPage);
      setTotalPages(bookPageDetail.data.totalPages);
    } catch (error) {
      const err = error as AxiosError<{ message: string }>;
      showSnackbar(err.message, "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <PrimaryLayout background="transparent">
      <img
        src="/banner-book.png"
        alt="Banner Buku"
        className="h-75 md:h-100 w-full object-cover"
      />
      {loading && (
        <div className="p-10">
          <StaticPageSkeleton />
        </div>
      )}
      <div className="flex flex-col justify-self-center w-full max-w-360 px-6 mb-10">
        <div className="absolute top-28 md:top-50">
          <img
            src={bookDetails?.coverUrl}
            alt="Cover Buku"
            className="w-40 h-42.5 md:w-62.5 md:h-75 object-cover rounded-lg"
          />
        </div>
        <div className="flex flex-col md:ml-70 mt-6">
          <h1 className="text-2xl md:text-[40px] font-coiny">
            {bookDetails?.title}
          </h1>
          <div className="flex flex-col md:flex-row justify-between">
            <p>Pengarang: {bookDetails?.author || "-"}</p>
            <p>
              Diposting pada:{" "}
              {dayjs(bookDetails?.updatedAt).format("DD MMMM YYYY") || "-"}
            </p>
          </div>
        </div>

        <div className="bg-[#f2f2f2] my-10 rounded-[10px]">
          {bookPage ? (
            <div
              className="prose prose-img:inline-block flex flex-col justify-self-center w-full max-w-360 p-6"
              dangerouslySetInnerHTML={{ __html: bookPage.content }}
            />
          ) : (
            <div className="p-6">Tidak ada konten</div>
          )}
        </div>

        <div className="flex flex-wrap-reverse justify-center gap-6 md:grid md:grid-cols-3 items-center">
          <Button
            component={Link}
            to={bookPath}
            className="w-full md:w-max"
            color="secondary"
            style={{ borderRadius: "100px" }}
            variant="contained"
            size="large"
          >
            KEMBALI KE DAFTAR
          </Button>
          <PaginationPage
            page={page}
            totalPages={totalPages}
            setPage={setPage}
          />
        </div>
      </div>
    </PrimaryLayout>
  );
}
