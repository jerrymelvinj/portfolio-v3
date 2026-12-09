"use client";

import { Toaster as Sonner } from "sonner";

type ToasterProps = React.ComponentProps<typeof Sonner>;

const Toaster = ({ ...props }: ToasterProps) => {
  return (
    <Sonner
      theme="light"
      className="toaster group"
      toastOptions={{
        classNames: {
          toast:
            "group toast group-[.toaster]:bg-white group-[.toaster]:text-black group-[.toaster]:border-[#e6e6e6] group-[.toaster]:shadow-soft group-[.toaster]:rounded-md font-sans",
          description: "group-[.toast]:text-black/70 text-xs",
          actionButton:
            "group-[.toast]:bg-black group-[.toast]:text-white font-semibold",
          cancelButton:
            "group-[.toast]:bg-zinc-800 group-[.toast]:text-black/70",
        },
      }}
      {...props}
    />
  );
};

export { Toaster };
