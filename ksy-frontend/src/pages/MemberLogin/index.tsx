import { useEffect, useState } from "react";
import { Alert, Box, Button, TextField } from "@mui/material";
import { AxiosError } from "axios";
import { useNavigate } from "react-router-dom";
import api from "../../utils/api";
import { homePath } from "../../utils/constants";
import { PasswordField } from "../../components/PasswordField";
import { Link } from "react-router-dom";

export default function MemberLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const tokenMember = localStorage.getItem("token_member");

  useEffect(() => {
    if (tokenMember) {
      navigate(homePath, { replace: true });
    }
  }, [tokenMember, navigate]);

  if (tokenMember) {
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

      localStorage.setItem("token_member", result.data.token);
      navigate(homePath);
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
        <img
          src="/logo.png"
          alt="Logo"
          width={65}
          height={65}
          className="my-4"
        />
      </Box>

      <Box className="flex flex-col items-center justify-center flex-1 px-4">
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
          type="submit"
          size="large"
          component={Link}
          to={homePath}
        >
          Kembali ke Beranda
        </Button>
      </Box>

      <footer className="h-25 bg-[#1D2025] text-white flex items-center justify-center text-center px-2 text-sm shrink-0">
        © 2026 Komunitas Sahabat Yesus Surabaya. All rights reserved.
      </footer>
    </Box>
  );
}
