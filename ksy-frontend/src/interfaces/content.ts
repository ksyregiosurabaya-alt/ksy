export interface ContentFormProps {
  type: "reflection" | "news" | "spiritual_practice" | "article";
  title: string;
  author: string;
  coverUrl: string;
  content: string;
}

export interface Content {
  _id: string;
  type: "reflection" | "news" | "spiritual_practice" | "article";
  title: string;
  author: string;
  coverUrl: string;
  content: string;
  isPublished: boolean;
  createdBy: string;
  updatedBy: string;
  updatedAt: string;
}
