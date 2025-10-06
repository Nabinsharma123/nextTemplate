import z from "zod";

export const ACCEPTED_IMAGE_MIME_TYPE = [
  "image/jpeg",
  "image/png",
  "image/jpg",
  "image/webp",
  "image/svg+xml",
];

export const ACCEPTED_IMAGE_EXTENSIONS = ["jpeg", "png", "jpg", "webp", "svg"];

export const ALLOWED_MIME_TYPES = [
  // Images
  ...ACCEPTED_IMAGE_MIME_TYPE,

  // Documents
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "application/vnd.ms-excel",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  "application/vnd.ms-powerpoint",
  "application/vnd.openxmlformats-officedocument.presentationml.presentation",
  "text/plain",
  "text/csv",
  "application/rtf",

  // Archives (optional)
  "application/zip",
  "application/x-7z-compressed",
  "application/x-rar-compressed",
  "application/gzip",
  "application/x-tar",
];

export const MAX_FILE_SIZE = 5 * 1024 * 1024;
export const MAX_IMAGE_SIZE = 5 * 1024 * 1024;

export const stringSchema = (name: string) =>
  z
    .string({ message: `${name} is required` })
    .min(1, { message: `${name} is required` });

export const numberSchema = (name: string) =>
  z.union([
    z
      .string({ error: `${name} is required` })
      .regex(/^\d+$/, {
        message: "Value must be a number",
      })
      .min(1, { error: `${name} is required` }),
    z.number({ error: `${name} is required` }),
  ]);

export const imageSchema = (name: string) =>
  z
    .instanceof(File, { error: `${name} is required` })
    .refine((file) => file.size <= MAX_IMAGE_SIZE, {
      message: `${name} must be <= ${MAX_IMAGE_SIZE}MB`,
    })
    .refine((file) => ACCEPTED_IMAGE_MIME_TYPE.includes(file.type), {
      message: `Invalid image type. Allowed types: ${ACCEPTED_IMAGE_EXTENSIONS.join(", ")}`,
    });

export const fileSchema = (name: string) =>
  z
    .instanceof(File, { error: `${name} is required` })
    .refine((file) => file.size <= MAX_FILE_SIZE, {
      message: `${name} must be <= ${MAX_FILE_SIZE}MB`,
    })
    .refine((file) => ALLOWED_MIME_TYPES.includes(file.type), {
      message: `Invalid file type. Allowed types: ${ALLOWED_MIME_TYPES.join(", ")}`,
    });
