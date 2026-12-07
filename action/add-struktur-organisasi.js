"use server";
import { revalidatePath } from "next/cache";
import { writeFile, mkdir } from "fs/promises";
import path from "path";
import { prisma } from "@/lib/db";

export const addStruktur = async (file) => {
    try {
        if (!file) {
            throw new Error("Parameter file tidak valid");
        }

        const timestamp = Date.now();
        const originalName = file.name.replace(/\s+/g, "");
        const extension = path.extname(originalName);
        const fileName = `${path.basename(originalName, extension)}-${timestamp}${extension}`;

        const uploadDir = path.join(process.cwd(), "uploads/struktur");
        await mkdir(uploadDir, { recursive: true });

        const filePath = path.join(uploadDir, fileName);
        await writeFile(filePath, Buffer.from(await file.arrayBuffer()));

        // Cek apakah sudah ada data sebelumnya
        const existing = await prisma.setwan.findFirst({
            orderBy: { createdAt: "asc" },
        });

        let savedData;
        if (existing) {
            savedData = await prisma.setwan.update({
                where: { id: existing.id },
                data: {
                    urlImageStrukturOrganisasi: fileName,
                },
            });
        } else {
            savedData = await prisma.setwan.create({
                data: {
                    urlImageStrukturOrganisasi: fileName,
                },
            });
        }

        revalidatePath("/dashboard/struktur-setwan");
        return savedData;
    } catch (error) {
        console.error("Terjadi error saat add/update data struktur organisasi:", error.message);
        return null;
    }
};