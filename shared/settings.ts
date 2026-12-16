import { z } from "zod";

export const genuiSettingsSchema = z.object({
  autoInstructions: z.boolean().default(true),
  autoRepair: z.boolean().default(true),
  webLookups: z.boolean().default(true),
  extraFolders: z.string().default(""),
  sidebarItem: z.boolean().default(true),
});

export type GenUiSettings = z.infer<typeof genuiSettingsSchema>;

export const DEFAULT_GENUI_SETTINGS: GenUiSettings = {
  autoInstructions: true,
  autoRepair: true,
  webLookups: true,
  extraFolders: "",
  sidebarItem: true,
};

export const genuiSettings = {
  schema: genuiSettingsSchema,
  defaults: DEFAULT_GENUI_SETTINGS,
} as const;

export function normalizeSettings(input: unknown): GenUiSettings {
  const parsed = genuiSettingsSchema.safeParse(input ?? {});
  if (parsed.success) return parsed.data;
  const record = typeof input === "object" && input !== null ? (input as Record<string, unknown>) : {};
  return {
    autoInstructions:
      typeof record.autoInstructions === "boolean"
        ? record.autoInstructions
        : DEFAULT_GENUI_SETTINGS.autoInstructions,
    autoRepair:
      typeof record.autoRepair === "boolean" ? record.autoRepair : DEFAULT_GENUI_SETTINGS.autoRepair,
    webLookups:
      typeof record.webLookups === "boolean" ? record.webLookups : DEFAULT_GENUI_SETTINGS.webLookups,
    extraFolders:
      typeof record.extraFolders === "string" ? record.extraFolders : DEFAULT_GENUI_SETTINGS.extraFolders,
    sidebarItem:
      typeof record.sidebarItem === "boolean" ? record.sidebarItem : DEFAULT_GENUI_SETTINGS.sidebarItem,
  };
}

export function parseFolders(value: string): string[] {
  return value
    .split(/[,\n]/)
    .map((folder) => folder.trim())
    .filter((folder) => folder !== "");
}
