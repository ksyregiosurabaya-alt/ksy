import type { JSX } from "react";
import { Box, Breadcrumbs, Link, Typography } from "@mui/material";
import HomeIcon from "@mui/icons-material/Home";

export interface BreadcrumbsItemProps {
  text: string;
  href?: string;
  icon?: JSX.Element;
  isLink: boolean;
}

interface BreadcrumbsProps {
  items: BreadcrumbsItemProps[];
}

export const breadcrumbs = {
  dashboard: [{ text: "Dashboard", isLink: false, icon: <HomeIcon /> }],
};

export const CustomBreadcrumbs = ({ items }: BreadcrumbsProps) => (
  <Breadcrumbs aria-label="breadcrumb">
    <Box className="pb-4">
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
          <Box className="flex">
            {item.icon}
            <Typography
              className="pl-2"
              key={item.text}
              variant="body1"
              component="h1"
            >
              {item.text}
            </Typography>
          </Box>
        );
      })}
    </Box>
  </Breadcrumbs>
);
