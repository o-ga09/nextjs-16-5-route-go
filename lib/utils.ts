import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/** 部品の内部でクラスを合成するためのヘルパー。画面コンポーネントからは使わない */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
