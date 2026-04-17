"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function createSkill(formData: FormData) {
  const name = formData.get("name") as string;
  const category = formData.get("category") as string;
  const levelStr = formData.get("level") as string;
  const level = levelStr ? parseInt(levelStr, 10) : null;

  await prisma.skill.create({
    data: {
      name,
      category,
      level,
    },
  });

  revalidatePath("/admin/dashboard/skills");
  return { success: true };
}

export async function updateSkill(id: string, formData: FormData) {
  const name = formData.get("name") as string;
  const category = formData.get("category") as string;
  const levelStr = formData.get("level") as string;
  const level = levelStr ? parseInt(levelStr, 10) : null;

  await prisma.skill.update({
    where: { id },
    data: {
      name,
      category,
      level,
    },
  });

  revalidatePath("/admin/dashboard/skills");
  return { success: true };
}

export async function deleteSkill(id: string) {
  await prisma.skill.delete({
    where: { id },
  });
  
  revalidatePath("/admin/dashboard/skills");
  return { success: true };
}
