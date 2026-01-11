export interface BannerFormProps {
  title: string;
  imageUrl: string;
  order: number;
}

export interface Banner {
  _id: string;
  title: string;
  imageUrl: string;
  order: number;
  isPublished: boolean;
  createdBy: string;
  updatedBy: string;
}
