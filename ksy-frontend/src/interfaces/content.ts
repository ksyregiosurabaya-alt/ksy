export interface ContentFormProps {
  type: "article" | "news" | "reflection";
  title: string;
  author: string;
  coverUrl: string;
  content: string;
}

export interface Content {
  _id: string;
  type: "article" | "news" | "reflection";
  title: string;
  author: string;
  coverUrl: string;
  content: string;
  isPublished: boolean;
  createdBy: string;
  updatedBy: string;
}
