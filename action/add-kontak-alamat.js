"use server";

import { prisma } from "@/lib/db";
import { revalidatePath } from "next/cache";

export const saveContactInfo = async (data) => {
  try {
    const existing = await prisma.kontak.findFirst({
      orderBy: { id: "asc" },
    });

    if (existing) {
      await prisma.kontak.update({
        where: { id: existing.id },
        data: {
          email: data.email,
          alamat: data.alamat,
          telp: data.telp,
          instagram: data.instagram,
          facebook: data.facebook,
          twitter: data.twitter,
          youtube: data.youtube,
          updatedAt: new Date(),
        },
      });
    } else {
      await prisma.kontak.create({
        data: {
          email: data.email,
          alamat: data.alamat,
          telp: data.telp,
          instagram: data.instagram,
          facebook: data.facebook,
          twitter: data.twitter,
          youtube: data.youtube,
        },
      });
    }

    revalidatePath("/");
    revalidatePath("/dashboard/kontak-dan-alamat");
  } catch (error) {
    console.error("terjadi kesalahan ketika mencoba menyimpan data alamat ke DB", error.message);
    throw error;
  }
};