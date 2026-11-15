import { ReactNode } from "react";

type SectionContainerProps = {
  children: ReactNode;
  items?: string;
  id?: string;
};

export const SectionContainer = ({ children, items, id }: SectionContainerProps) => {
  return (
    <section
      id={id}
      data-scroll-reveal
      className={`relative mx-auto mt-8 w-full max-w-6xl flex-1 px-5 pb-20 sm:px-10 lg:px-16 ${
        items ? "" : "flex flex-col items-center"
      }`}
    >
      {children}
    </section>
  );
};
