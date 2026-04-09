import Button from "@mui/material/Button";
import { Link } from "react-router-dom";
import { contentPath } from "../constants/navigation";
import type { Content } from "../interfaces/content";
import { contentType } from "../constants/content";

interface ContentCardProps {
  content: Content;
}

export const ContentCard = ({ content }: ContentCardProps) => (
  <div className="bg-white rounded-xl shadow-lg overflow-hidden">
    <div className="relative">
      <img
        src={content.coverUrl}
        alt="Cover Konten"
        className="w-full h-50 md:h-100 object-cover"
      />

      <div className="absolute top-4 right-4 bg-white font-bold text-sm px-3 py-1 rounded-full shadow">
        {contentType[content.type]}
      </div>
    </div>

    <div className="p-6 shadow-lg">
      <h2 className="text-xl font-bold mb-3">{content.title}</h2>
      <div
        className="mb-6 line-clamp-3 [&_img]:hidden whitespace-pre-wrap"
        dangerouslySetInnerHTML={{ __html: content.content }}
      />
      <Button
        component={Link}
        to={`${contentPath}/${content._id}`}
        className="w-full md:w-max"
        color="primary"
        style={{ borderRadius: "100px" }}
        variant="contained"
        size="large"
      >
        BACA SELENGKAPNYA
      </Button>
    </div>
  </div>
);
