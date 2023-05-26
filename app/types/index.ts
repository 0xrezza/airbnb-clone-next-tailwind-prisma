import { User } from "@prisma/client";

export type Safeuser = Omit<
  User,
  "createdAt" | "updatedAt" | "emailverified"
> & {
  createdAt: string;
  updatedAt: string;
  emailverified: string | null;
};
