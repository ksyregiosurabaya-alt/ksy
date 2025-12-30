import { Typography } from "@mui/material";
import { Layout } from "../../components/Layout";

export default function Dashboard() {
  return (
    <Layout>
      <Typography variant="h4" gutterBottom>
        Selamat Datang
      </Typography>
      <Typography paragraph>
        Ini adalah konten utama dashboard Anda. Anda bisa mulai menambahkan
        Grid, Card, atau Table di sini.
      </Typography>
    </Layout>
  );
}
