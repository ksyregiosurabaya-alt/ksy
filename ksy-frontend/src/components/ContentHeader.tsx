import { Box, Button, Typography } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import { Link } from "react-router-dom";

interface ContentHeaderProps {
  title: string;
  isLink?: boolean;
  pathLink?: string;
  handleClick?: () => void;
}

export const ContentHeader = ({
  title,
  isLink,
  pathLink,
  handleClick,
}: ContentHeaderProps) => (
  <Box className="flex justify-between items-center mb-4">
    <Typography variant="h4" component="h1" fontWeight="bold" gutterBottom>
      {title}
    </Typography>
    {isLink && pathLink && (
      <Button
        component={Link}
        to={pathLink}
        variant="contained"
        color="success"
        startIcon={<AddIcon />}
      >
        Tambah
      </Button>
    )}
    {handleClick && (
      <Button
        variant="contained"
        color="success"
        startIcon={<AddIcon />}
        onClick={handleClick}
      >
        Tambah
      </Button>
    )}
  </Box>
);
