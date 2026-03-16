import { useEffect, useState } from "react";
import { Alert, Box, Button, TextField } from "@mui/material";
import { AxiosError } from "axios";
import { useLocation, useNavigate } from "react-router-dom";
import api from "../../utils/api";
import { PasswordField } from "../../components/PasswordField";
import { Link } from "react-router-dom";
import { isMemberAuthenticated } from "../../utils/auth";
import { Logo } from "../../components/Logo";
import { Footer } from "../../components/Footer";
import { homePath } from "../../constants/navigation";

export default function MemberLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const nextPath = location.state?.from || "/";
  const isAuth = isMemberAuthenticated();

  useEffect(() => {
    if (isAuth) {
      navigate(nextPath, { replace: true });
      location.state = {};
    }
  }, [isAuth, navigate]);

  if (isAuth) {
    return null;
  }

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    try {
      setLoading(true);
      const result = await api.post("/auth/member-login", {
        email,
        password,
      });

      localStorage.setItem("tokenMember", result.data.token);
      localStorage.setItem("memberName", result.data.member.name);
    } catch (error) {
      const err = error as AxiosError<{ message: string }>;
      if (err.response) {
        const serverMessage = err.response.data?.message;
        setError(serverMessage || "Email atau Kata Sandi salah");
      } else if (err.request) {
        setError("Server tidak merespon. Pastikan server jalan.");
      } else {
        setError("Terjadi kesalahan sistem.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box component="main" className="min-h-screen bg-white flex flex-col">
      <Box className="h-25 bg-[#D12648] flex justify-center shrink-0">
        <Logo />
      </Box>

      <Box className="flex flex-col items-center justify-center flex-1 px-6">
        <h1 className="text-3xl font-coiny">Anggota KSY</h1>
        <p>Silahkan masukkan Email dan Kata Sandi Anda</p>
        <Box
          className="flex flex-col gap-6 rounded-xl my-8 p-6 w-full md:w-100 border border-[#C6C6C6] shadow-lg"
          component="form"
          autoComplete="off"
          onSubmit={handleSubmit}
        >
          {error && <Alert severity="error">{error}</Alert>}
          <TextField
            label="Email"
            required
            disabled={loading}
            onChange={(event) => setEmail(event.target.value)}
          />
          <PasswordField
            disabled={loading}
            onChange={(event) => setPassword(event.target.value)}
          />
          <Button
            color="primary"
            loading={loading}
            style={{ borderRadius: "100px" }}
            variant="contained"
            type="submit"
            size="large"
          >
            Masuk
          </Button>
        </Box>
        <Button
          className="md:w-[30%] w-full"
          color="secondary"
          loading={loading}
          style={{ borderRadius: "100px" }}
          variant="contained"
          size="large"
          component={Link}
          to={homePath}
        >
          Kembali ke Beranda
        </Button>
      </Box>

      <Footer />
    </Box>
  );
}
