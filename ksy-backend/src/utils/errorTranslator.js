const translateError = (error) => {
  const message = error.message?.toLowerCase() || "";
  if (message.includes("unsupported image format")) {
    return "Format gambar tidak didukung";
  } else if (message.includes("enoent")) {
    return "File tidak ditemukan";
  } else if (message.includes("the resource already exists")) {
    return "File sudah ada di penyimpanan";
  } else if (message.includes("invalid key")) {
    return "Konfigurasi penyimpanan tidak valid";
  } else if (message.includes("duplicate key")) {
    return "Data sudah ada (duplikat)";
  }

  return "Terjadi kesalahan saat memproses data";
};

module.exports = translateError;
