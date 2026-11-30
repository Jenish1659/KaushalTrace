import React from "react";
import "../../styles/photo-frame.css";
import "../../styles/auth.css";
import "../../styles/auth-responsive.css";

export default function RootAuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
