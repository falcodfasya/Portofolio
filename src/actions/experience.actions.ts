"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function createExperience(formData: FormData) {
  const title = formData.get("title") as string;
  const company = formData.get("company") as string;
  const type = formData.get("type") as string;
  const location = formData.get("location") as string;
  const description = formData.get("description") as string;
  const startDateStr = formData.get("startDate") as string;
  const endDateStr = formData.get("endDate") as string;
  const isCurrent = formData.get("isCurrent") === "true";

  await prisma.experience.create({
    data: {
      title,
      company,
      type: type || "work",
      location,
      description,
      startDate: new Date(startDateStr),
      endDate: endDateStr && !isCurrent ? new Date(endDateStr) : null,
      isCurrent,
    },
  });

  revalidatePath("/admin/dashboard/experience");
  return { success: true };
}

export async function updateExperience(id: string, formData: FormData) {
  const title = formData.get("title") as string;
  const company = formData.get("company") as string;
  const type = formData.get("type") as string;
  const location = formData.get("location") as string;
  const description = formData.get("description") as string;
  const startDateStr = formData.get("startDate") as string;
  const endDateStr = formData.get("endDate") as string;
  const isCurrent = formData.get("isCurrent") === "true";

  await prisma.experience.update({
    where: { id },
    data: {
      title,
      company,
      type: type || "work",
      location,
      description,
      startDate: new Date(startDateStr),
      endDate: endDateStr && !isCurrent ? new Date(endDateStr) : null,
      isCurrent,
    },
  });

  revalidatePath("/admin/dashboard/experience");
  return { success: true };
}

export async function deleteExperience(id: string) {
  await prisma.experience.delete({
    where: { id },
  });
  
  revalidatePath("/admin/dashboard/experience");
  return { success: true };
}
