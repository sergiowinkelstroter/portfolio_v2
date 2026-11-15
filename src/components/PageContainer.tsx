import { ReactNode } from "react";
import { ScrollMotion } from "@/components/ScrollMotion";

export const PageContainer = ({ children }: { children: ReactNode }) => {
  return (
    <main className="relative min-h-screen sm:pl-64">
      <div
        className="editorial-grid pointer-events-none fixed inset-0 z-0 sm:left-64"
        aria-hidden
      />
      <div className="relative z-10 mx-auto flex min-h-[calc(100vh-3.5rem)] flex-col sm:min-h-screen">
        <ScrollMotion>{children}</ScrollMotion>
      </div>
    </main>
  );
};
