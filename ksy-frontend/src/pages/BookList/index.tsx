import { useEffect, useState } from "react";
import PrimaryLayout from "../../components/PrimaryLayout";
import type { AxiosError } from "axios";
import api from "../../utils/api";
import { useSnackbar } from "../../context/Snackbar";
import type { Book } from "../../interfaces/book";
import { BookSkeleton } from "../../components/BookSkeleton";
import { BookCard } from "../../components/BookCard";
import SearchIcon from "@mui/icons-material/Search";
import FormControl from "@mui/material/FormControl";
import OutlinedInput from "@mui/material/OutlinedInput";
import InputAdornment from "@mui/material/InputAdornment";
import IconButton from "@mui/material/IconButton";

export default function BookList() {
  const { showSnackbar } = useSnackbar();
  const [books, setBooks] = useState<Book[]>([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [keyword, setKeyword] = useState("");

  const skeletonCount = books.length === 0 ? 8 : 4;

  useEffect(() => {
    fetchBook({ pageNumber: page });
  }, [page]);

  useEffect(() => {
    const handleScroll = () => {
      if (
        !loading &&
        hasMore &&
        window.innerHeight + window.scrollY >= document.body.offsetHeight - 200
      ) {
        setPage((prev) => prev + 1);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, [loading, hasMore]);

  const fetchBook = async (params?: {
    searchValue?: string;
    pageNumber?: number;
    force?: boolean;
  }) => {
    if (!params?.force && (loading || !hasMore)) return;

    const searchValue = params?.searchValue ?? "";
    const pageNumber = params?.pageNumber ?? page;

    try {
      setLoading(true);
      const bookData = await api.get("/public/book", {
        params: {
          search: searchValue,
          page: pageNumber,
          limit: 10,
        },
      });

      setBooks((prev) => [...prev, ...bookData.data.books]);
      setHasMore(bookData.data.hasMore);
    } catch (error) {
      const err = error as AxiosError<{ message: string }>;
      showSnackbar(err.message, "error");
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const searchValue = formData.get("search") as string;

    setKeyword(searchValue);
    setBooks([]);
    setPage(1);
    setHasMore(true);

    fetchBook({ searchValue, pageNumber: 1, force: true });
  };

  return (
    <PrimaryLayout background="transparent">
      <img
        src="/banner-book.png"
        alt="Banner Buku"
        className="h-75 md:h-100 w-full object-cover"
      />
      <div className="flex flex-col justify-self-center w-full max-w-360 px-10 mb-10">
        <h1 className="text-2xl md:text-[40px] font-coiny text-center mt-10 mb-6">
          Daftar Buku KSY
        </h1>
        <p className="leading-relaxed text-justify mb-10">
          Kumpulan buku rohani Komunitas Sahabat Yesus (KSY) sebagai sarana
          pembinaan iman dan refleksi spiritual. Buku-buku ini mendukung
          pertumbuhan hidup Kristiani bersama komunitas dalam kehidupan
          sehari-hari.
        </p>
        <form autoComplete="off" onSubmit={handleSearch}>
          <FormControl variant="outlined" className="w-full md:w-100">
            <OutlinedInput
              name="search"
              placeholder="Cari Buku"
              value={keyword}
              onChange={(event) => setKeyword(event.target.value)}
              startAdornment={
                <InputAdornment position="start">
                  <IconButton aria-label="Cari Buku" type="submit">
                    <SearchIcon />
                  </IconButton>
                </InputAdornment>
              }
            />
          </FormControl>
        </form>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(160px,1fr))] md:grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-6 md:gap-10 mt-10">
          {books.map((book, index) => (
            <BookCard key={index} book={book} />
          ))}
          {loading &&
            Array.from({ length: skeletonCount }).map((_, index) => (
              <BookSkeleton key={`skeleton-${index}`} />
            ))}
          {books.length === 0 && (
            <p className="text-center font-semibold">
              Data buku tidak tersedia
            </p>
          )}
        </div>
      </div>
    </PrimaryLayout>
  );
}
