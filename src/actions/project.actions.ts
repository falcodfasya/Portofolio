"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { writeFile, mkdir } from "fs/promises";
import path from "path";
import { existsSync } from "fs";

export async function getProjects() {
  return await prisma.project.findMany({
    orderBy: { createdAt: "desc" },
  });
}

export async function createProject(formData: FormData) {
  const title = formData.get("title") as string;
  const description = formData.get("description") as string;
  const techStack = formData.get("techStack") as string;
  const sourceUrl = formData.get("sourceUrl") as string;
  const liveUrl = formData.get("liveUrl") as string;
  const category = formData.get("category") as string;
  const status = formData.get("status") as string;
  
  const image = formData.get("image") as File;
  let imageUrl = null;

  if (image && image.size > 0) {
    const bytes = await image.arrayBuffer();
    const buffer = Buffer.from(bytes);
    
    // Ensure public/uploads exists
    const uploadsDir = path.join(process.cwd(), "public/uploads");
    if (!existsSync(uploadsDir)) {
      await mkdir(uploadsDir, { recursive: true });
    }

    const fileName = `${Date.now()}-${image.name.replace(/\s+/g, '-')}`;
    const filePath = path.join(uploadsDir, fileName);
    
    await writeFile(filePath, buffer);
    imageUrl = `/uploads/${fileName}`;
  }

  await prisma.project.create({
    data: {
      title,
      description,
      techStack,
      sourceUrl,
      liveUrl,
      category,
      status: status || "draft",
      imageUrl,
    },
  });

  revalidatePath("/admin/dashboard/projects");
  revalidatePath("/");
  return { success: true };
}

export async function updateProject(id: string, formData: FormData) {
  const title = formData.get("title") as string;
  const description = formData.get("description") as string;
  const techStack = formData.get("techStack") as string;
  const sourceUrl = formData.get("sourceUrl") as string;
  const liveUrl = formData.get("liveUrl") as string;
  const category = formData.get("category") as string;
  const status = formData.get("status") as string;
  
  const image = formData.get("image") as File;
  const dataToUpdate: any = {
    title,
    description,
    techStack,
    sourceUrl,
    liveUrl,
    category,
    status: status || "draft",
  };

  if (image && image.size > 0) {
    const bytes = await image.arrayBuffer();
    const buffer = Buffer.from(bytes);
    const uploadsDir = path.join(process.cwd(), "public/uploads");
    if (!existsSync(uploadsDir)) {
      await mkdir(uploadsDir, { recursive: true });
    }
    const fileName = `${Date.now()}-${image.name.replace(/\s+/g, '-')}`;
    const filePath = path.join(uploadsDir, fileName);
    await writeFile(filePath, buffer);
    dataToUpdate.imageUrl = `/uploads/${fileName}`;
  }

  await prisma.project.update({
    where: { id },
    data: dataToUpdate,
  });

  revalidatePath("/admin/dashboard/projects");
  revalidatePath("/");
  return { success: true };
}

export async function deleteProject(id: string) {
  await prisma.project.delete({
    where: { id },
  });
  
  revalidatePath("/admin/dashboard/projects");
  revalidatePath("/");
  return { success: true };
}
