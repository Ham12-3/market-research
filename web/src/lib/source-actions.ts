"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function createSource(formData: FormData) {
  const session = await getSession();
  if (!session?.user?.id) throw new Error("Unauthorized");

  const title = (formData.get("title") as string)?.trim();
  if (!title) throw new Error("Title is required");

  const type = (formData.get("type") as string)?.trim() || null;
  const url = (formData.get("url") as string)?.trim() || null;
  const metadata = (formData.get("metadata") as string)?.trim() || null;

  await prisma.source.create({
    data: { title, type, url, metadata },
  });

  revalidatePath("/app/sources");
  redirect("/app/sources");
}

export async function updateSource(sourceId: string, formData: FormData) {
  const session = await getSession();
  if (!session?.user?.id) throw new Error("Unauthorized");

  const title = (formData.get("title") as string)?.trim();
  if (!title) throw new Error("Title is required");

  const type = (formData.get("type") as string)?.trim() || null;
  const url = (formData.get("url") as string)?.trim() || null;
  const metadata = (formData.get("metadata") as string)?.trim() || null;

  await prisma.source.update({
    where: { id: sourceId },
    data: { title, type, url, metadata },
  });

  revalidatePath("/app/sources");
  revalidatePath(`/app/sources/${sourceId}`);
  redirect(`/app/sources/${sourceId}`);
}

export async function deleteSource(sourceId: string) {
  const session = await getSession();
  if (!session?.user?.id) throw new Error("Unauthorized");

  await prisma.source.delete({ where: { id: sourceId } });
  revalidatePath("/app/sources");
  redirect("/app/sources");
}
