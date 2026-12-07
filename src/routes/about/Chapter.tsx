import React from "react";
import { Box, Typography } from "@mui/material";

type Props = {
  title: string;
  children: React.ReactNode;
};

export const Chapter = ({ title, children }: Props) => (
  <Box component="section" sx={{ mb: 6, "& p": { mb: 3, fontSize: `1.125rem`, lineHeight: 1.8 } }}>
    <Typography variant="h4" component="h2" sx={{ mb: 2, color: `secondary.main` }}>
      {title}
    </Typography>
    {children}
  </Box>
);
