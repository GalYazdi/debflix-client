import type React from "react";

type Props = {
  children: React.ReactNode;
  onClose: () => void;
};

export const Modal = ({ children, onClose }: Props) => {
  const handleBackDropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };
  return (
    <div className={"flex fixed justify-center items-center w-full h-full bg-black/50 inset-0 z-100"} onClick={handleBackDropClick}>
      <div className={"mb-36"}>{children}</div>
    </div>
  );
};
