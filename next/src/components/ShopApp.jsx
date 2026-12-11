"use client";
import { useEffect } from "react";
import { SHELL } from "@/lib/shell";
import { initShop } from "@/lib/shopApp";

export default function ShopApp() {
  useEffect(() => { initShop(); }, []);
  return <div suppressHydrationWarning dangerouslySetInnerHTML={{ __html: SHELL }} />;
}
