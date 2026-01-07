export interface BookFormProps {
  title: string;
  author: string;
  description: string;
  coverUrl: string;
  totalPages: number;
}

export interface Book {
  _id: string;
  title: string;
  author: string;
  description: string;
  coverUrl: string;
  totalPages: number;
  isPublished: boolean;
  createdBy: string;
  updatedBy: string;
}

export interface BookPageFormProps {
  _id: string;
  pageNumber: number;
  content: string;
  status: boolean;
}

export interface BookPage {
  _id: string;
  bookId: string;
  pageNumber: number;
  content: string;
  createdBy: string;
  updatedBy: string;
}
