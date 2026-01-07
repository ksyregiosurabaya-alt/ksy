import { styled } from "@mui/material/styles";
import Button from "@mui/material/Button";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import { Box } from "@mui/material";
import { Cancel } from "@mui/icons-material";

interface InputFileUploadProps {
  file: File | null;
  preview: string | null;
  handleFileChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  handleCancelUpload: () => void;
}

const VisuallyHiddenInput = styled("input")({
  clip: "rect(0 0 0 0)",
  clipPath: "inset(50%)",
  height: 1,
  overflow: "hidden",
  position: "absolute",
  bottom: 0,
  left: 0,
  whiteSpace: "nowrap",
  width: 1,
});

export const InputFileUpload = ({
  file,
  preview,
  handleFileChange,
  handleCancelUpload,
}: InputFileUploadProps) => {
  return (
    <>
      {file && preview ? (
        <Box className="flex gap-2">
          <Box className="h-75" component="img" src={preview} alt="Preview" />
          <Cancel
            className="cursor-pointer"
            color="error"
            onClick={handleCancelUpload}
          />
        </Box>
      ) : (
        <Button
          component="label"
          role={undefined}
          variant="contained"
          tabIndex={-1}
          startIcon={<CloudUploadIcon />}
        >
          Unggah
          <VisuallyHiddenInput
            id="file"
            type="file"
            onChange={handleFileChange}
            accept="image/*"
          />
        </Button>
      )}
    </>
  );
};
