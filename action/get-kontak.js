"use server";

import { prisma } from "@/lib/db";


export const getKontak = async () => {
    try {
        const data = await prisma.kontak.findFirst({
            orderBy:{
                createdAt:"asc"
            }        })
        console.log("data kontak di panggil", data)
        return data
    } catch (error) {
        console.error("Terjadi error saat mengambil data kontak", error.message)
        return null
    }
}