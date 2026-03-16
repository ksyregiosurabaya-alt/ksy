import Button from "@mui/material/Button";
import type { Book } from "../interfaces/book";
import { Link } from "react-router-dom";
import { bookPath } from "../constants/navigation";

interface BookCardProps {
  book: Book;
}

export const BookCard = ({ book }: BookCardProps) => (
  <div className="w-max justify-self-center">
    <img
      src={book.coverUrl}
      alt="Banner Buku"
      className="h-50 w-40 md:h-100 md:w-70 object-cover rounded-lg justify-self-center"
    />
    <div className="w-full line-clamp-2 text-center font-bold min-h-12 my-4">
      {book.title}
    </div>
    <Button
      component={Link}
      to={`${bookPath}/${book._id}`}
      className="w-full self-center mt-auto"
      color="primary"
      style={{ borderRadius: "100px" }}
      variant="contained"
      size="large"
    >
      BACA BUKU
    </Button>
  </div>
);
