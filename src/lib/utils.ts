import { clsx, type ClassValue } from "clsx";
import { toast } from "sonner";
import { twMerge } from "tailwind-merge";
import { baseUrl } from "./axiosIntance";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const handleRequest = async <T>(req: Promise<T>) => {
  try {
    const data = await req;
    return { data, error: null };
  } catch (error) {
    toast.error(
      error instanceof Error ? error.message : "An unexpected error occurred"
    );
    return { data: null, error: error as InstanceType<typeof Error> };
  }
};

export const mediaUrl = (fileId: string) => {
  return `${baseUrl}file/${fileId}`;
};

export function getFileExtension(filename: string): string | null {
  const parts = filename.split(".");
  return parts.length > 1 ? parts.pop() || null : null;
}

export async function downloadFile(fileUrl: string, fileName: string) {
  const response = await fetch(fileUrl);
  const blob = await response.blob();
  const blobUrl = URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = blobUrl;
  link.download = fileName || "download";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  URL.revokeObjectURL(blobUrl); // cleanup
}
