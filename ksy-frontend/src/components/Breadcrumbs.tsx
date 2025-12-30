import { Box, Breadcrumbs, Link, Typography } from "@mui/material";

interface BreadcrumbsItemProps {
  text: string;
  href?: string;
  isLink: boolean;
}
interface BreadcrumbsProps {
  items: BreadcrumbsItemProps[];
}

export const Breasdcrumbs = ({ items }: BreadcrumbsProps) => (
  <Breadcrumbs aria-label="breadcrumb">
    <Box className="text-white pb-4">
      {items.map((item: BreadcrumbsItemProps) => {
        return item.isLink ? (
          <Link
            key={item.text}
            underline="hover"
            color="inherit"
            href={item.href}
          >
            {item.text}
          </Link>
        ) : (
          <Typography key={item.text} variant="h6" component="h1">
            {item.text}
          </Typography>
        );
      })}
    </Box>
  </Breadcrumbs>
);
