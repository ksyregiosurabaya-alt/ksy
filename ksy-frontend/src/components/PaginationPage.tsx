import FormControl from "@mui/material/FormControl";
import OutlinedInput from "@mui/material/OutlinedInput";
import ArrowBackIosIcon from "@mui/icons-material/ArrowBackIos";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import Button from "@mui/material/Button";

interface PaginationPageProps {
  page: number;
  totalPages: number;
  setPage: React.Dispatch<React.SetStateAction<number>>;
}

export const PaginationPage = ({
  page,
  totalPages,
  setPage,
}: PaginationPageProps) => (
  <div className="flex items-center mx-auto gap-4 md:gap-6">
    <Button
      color="inherit"
      className={`w-full md:w-max text-[#1D2025] ${page <= 1 && "invisible"}`}
      variant="text"
      size="large"
      style={{ borderRadius: "100px" }}
      startIcon={<ArrowBackIosIcon />}
      onClick={() => setPage((page) => Math.max(1, page - 1))}
    >
      <span className="hidden md:inline">SEBELUMNYA</span>
    </Button>
    <form autoComplete="off">
      <FormControl variant="outlined" className="w-15">
        <OutlinedInput
          name="page"
          type="text"
          inputProps={{
            inputMode: "numeric",
            pattern: "[0-9]*",
          }}
          value={page}
          onChange={(event) => {
            const value = event.target.value;
            if (/^\d*$/.test(value)) {
              const number = Number(value);

              if (number <= totalPages) {
                setPage(number);
              }
            }
          }}
          sx={{
            "& input": {
              textAlign: "center",
              backgroundColor: "primary.light",
            },
          }}
        />
      </FormControl>
    </form>
    <span className="text-lg font-medium whitespace-nowrap">
      / {totalPages}
    </span>
    <Button
      color="inherit"
      className={`w-full md:w-max text-[#1D2025] ${page === totalPages && "invisible"}`}
      variant="text"
      size="large"
      style={{ borderRadius: "100px" }}
      endIcon={<ArrowForwardIosIcon />}
      onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
    >
      <span className="hidden md:inline">SELANJUTNYA</span>
    </Button>
  </div>
);
