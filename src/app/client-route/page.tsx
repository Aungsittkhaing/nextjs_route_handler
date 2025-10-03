"use client";
import { useTheme } from "@/components/theme-provider";
import { ClientSideFunction } from "@/utils/client-utils";
import React from "react";

export default function ImageSlider() {
  const theme = useTheme();
  const result = ClientSideFunction();
  return (
    <div>
      <h2 style={{ color: theme.colors.primary }}>Client Page</h2>
      <h3 style={{ color: theme.colors.secondary }}>Client Page</h3>
      <p>{result}</p>
    </div>
  );
}
