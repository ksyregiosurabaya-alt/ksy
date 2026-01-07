import { Box, Modal } from "@mui/material";

interface CustomModalProps {
  open: boolean;
  children: React.ReactNode;
  onClose: () => void;
}

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: { md: "50%", xs: "90%" },
  height: "auto",
  bgcolor: "background.paper",
  boxShadow: 24,
  p: 4,
};

export const CustomModal = ({ open, onClose, children }: CustomModalProps) => (
  <Modal open={open} onClose={onClose}>
    <Box sx={style}>{children}</Box>
  </Modal>
);
