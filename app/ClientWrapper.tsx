// ClientWrapper.tsx
"use client";
import { HeroUIProvider } from "@heroui/react";
import { AppNavbar } from "@/components/ui/app-navbar";
import PageTransition from "@/components/PageTransition";
import { ToastProvider } from "@heroui/react";
import { ReactQueryClientProvider } from "@/services/react-query/queryProvider";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";

export default function ClientWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <HeroUIProvider>
      <ReactQueryClientProvider>
        <ReactQueryDevtools initialIsOpen={false} />
        <ToastProvider placement="top-right" />
      <div>
        <AppNavbar />

        <main>
          <PageTransition>{children}</PageTransition>
        </main>
      </div>
      </ReactQueryClientProvider>
    </HeroUIProvider>
  );
}
