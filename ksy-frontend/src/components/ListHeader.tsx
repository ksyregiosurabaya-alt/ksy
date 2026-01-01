import { Box, Button, Typography } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import { useNavigate } from "react-router-dom";

interface ListHeaderProps {
  title: string;
  pathLink: string;
}

export const ListHeader = ({ title, pathLink }: ListHeaderProps) => {
  const navigate = useNavigate();

  const handleClickAdd = () => {
    navigate(pathLink);
  };

  return (
    <Box className="flex justify-between items-center mb-4">
      <Typography variant="h4" component="h1" gutterBottom>
        {title}
      </Typography>
      <Button
        variant="contained"
        color="success"
        startIcon={<AddIcon />}
        onClick={handleClickAdd}
      >
        Tambah
      </Button>
    </Box>
  );
};
