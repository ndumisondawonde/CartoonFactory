import type { ReactNode } from "react";

type ProjectLayoutProps = {
  children: ReactNode;
};

export default function ProjectLayout({
  children,
}: ProjectLayoutProps) {
  return children;
}