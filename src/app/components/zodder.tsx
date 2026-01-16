"use client";

import { useEffect } from "react";
import * as z from "zod/mini";

export const Zodder = () => {
  useEffect(() => {
    z.string().safeParse("Mario");
  });

  return null;
};
