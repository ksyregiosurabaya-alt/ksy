import Button from "@mui/material/Button";
import { Link } from "react-router-dom";

interface CardProps {
  imageUrl: string;
  imageAlt: string;
  type: string;
  title: string;
  pathLink: string;
  buttonText: string;
}

export const Card = ({
  imageUrl,
  imageAlt,
  type,
  title,
  pathLink,
  buttonText,
}: CardProps) => (
  <div
    className="relative rounded-2xl shadow-xl overflow-hidden 
                w-70 md:w-full max-w-md 
                flex flex-col h-full shrink-0"
  >
    <div className="relative">
      <img
        src={imageUrl}
        alt={imageAlt}
        className="w-full aspect-4/3 object-cover"
      />
      <span className="absolute top-4 right-4 bg-white/90 text-xs font-semibold px-3 py-1 rounded-full shadow">
        {type}
      </span>
    </div>

    <div className="p-6 flex flex-col gap-6 flex-1">
      <h3 className="text-2xl font-semibold line-clamp-2 min-h-16">{title}</h3>

      <Button
        component={Link}
        to={pathLink}
        className="w-full md:w-max self-center mt-auto"
        color="primary"
        style={{ borderRadius: "100px" }}
        variant="contained"
        size="large"
      >
        {buttonText}
      </Button>
    </div>
  </div>
);
