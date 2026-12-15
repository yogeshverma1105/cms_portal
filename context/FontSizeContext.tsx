
"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

type FontSize = "small" | "normal" | "large";

interface FontSizeContextType {
  fontSize: FontSize;
  setFontSize: (size: FontSize) => void;
}

const FontSizeContext = createContext<
  FontSizeContextType | undefined
>(undefined);

export function FontSizeProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [fontSize, setFontSize] =
    useState<FontSize>("normal");

  const [isLoaded, setIsLoaded] = useState(false);

  // Browser se saved font size load karo
  useEffect(() => {
    const savedSize = localStorage.getItem("cms-font-size");

    if (
      savedSize === "small" ||
      savedSize === "normal" ||
      savedSize === "large"
    ) {
      setFontSize(savedSize);
    }

    setIsLoaded(true);
  }, []);

  // Globally font size apply karo
  useEffect(() => {
    if (!isLoaded) return;

    const fontSizes = {
      small: "14px",
      normal: "16px",
      large: "18px",
    };

    document.documentElement.style.fontSize =
      fontSizes[fontSize];

    localStorage.setItem("cms-font-size", fontSize);

  }, [fontSize, isLoaded]);

  return (
    <FontSizeContext.Provider
      value={{ fontSize, setFontSize }}
    >
      {children}
    </FontSizeContext.Provider>
  );
}

// Custom hook
export function useFontSize() {
  const context = useContext(FontSizeContext);

  if (!context) {
    throw new Error(
      "useFontSize must be used inside FontSizeProvider"
    );
  }

  return context;
}
