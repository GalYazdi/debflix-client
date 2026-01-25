import React, { createContext, useContext, useRef } from "react";

type CategoryContextType = {
  categoryRef: React.RefObject<Map<string, HTMLDivElement | null>>;
  setCategoryMap: (category: string, ref: HTMLDivElement | null) => void;
  getCategoryMap: (category: string) => HTMLDivElement | null;
};

type Props = {
  children: React.ReactNode
}

const CategoryContext = createContext<CategoryContextType | null>(null);

export const CategoryProvider = ({ children }: Props) => {
  const categoryRef = useRef<Map<string, HTMLDivElement | null>>(new Map());

  const setCategoryMap = (category: string, ref: HTMLDivElement | null) => {
    categoryRef.current.set(category, ref);
  }

  const getCategoryMap = (category: string) => {
    return categoryRef.current.get(category) ?? null;
  }

  return (
    <CategoryContext.Provider
      value={{categoryRef, setCategoryMap, getCategoryMap }}
    >
      {children}
    </CategoryContext.Provider>
  );
};

export const useCategory = () => {
    const context = useContext(CategoryContext);
    if (!context) {
      throw new Error("useCategory must be used within a CategoryProvider");
    }
    return context;
  };