export const homePath = "/";
export const bookPath = "/book";
export const contentPath = "/content";
export const aboutPath = "/about";
const contactPath = "/contact";

export const internalLoginPath = "/internal/login";
export const internalPath = "/internal";
export const memberLoginPath = "/login";

export const navigationLinks = [
  { name: "BERANDA", path: "/" },
  { name: "BUKU", path: bookPath },
  { name: "KONTEN", path: contentPath },
  {
    name: "PROFIL",
    subLinks: [
      { name: "TENTANG KAMI", path: aboutPath },
      { name: "KONTAK KAMI", path: contactPath },
    ],
  },
];
