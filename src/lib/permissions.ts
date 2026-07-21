export type SectionAction = "read" | "create" | "update" | "delete";

export type SectionPermissions = {
  read: boolean;
  create: boolean;
  update: boolean;
  delete: boolean;
};

export type UserPermissionsConfig = {
  programs?: SectionPermissions;
  departments?: SectionPermissions;
  events?: SectionPermissions;
  media?: SectionPermissions;
  settings?: SectionPermissions;
  users?: SectionPermissions;
};

export const SECTIONS = ["programs", "departments", "events", "media", "settings", "users"] as const;

export const DEFAULT_PERMISSIONS: UserPermissionsConfig = {
  programs: { read: true, create: true, update: true, delete: true },
  departments: { read: true, create: true, update: true, delete: true },
  events: { read: true, create: true, update: true, delete: true },
  media: { read: true, create: true, update: true, delete: true },
  settings: { read: true, create: true, update: true, delete: true },
  users: { read: true, create: true, update: true, delete: true },
};

// Check if a user configuration allows a specific permission
export function hasPermission(
  user: { role: string; permissions?: string } | null,
  section: keyof UserPermissionsConfig,
  action: SectionAction
): boolean {
  if (!user) return false;

  // Superadmins bypass all permissions restrictions
  if (user.role === "SUPERADMIN" || user.role === "SUPER_ADMIN") {
    return true;
  }

  try {
    const config: UserPermissionsConfig = user.permissions 
      ? JSON.parse(user.permissions) 
      : {};

    const sectionPerms = config[section];
    if (!sectionPerms) {
      // Default to true for backward-compatibility if user has no configurations
      return DEFAULT_PERMISSIONS[section]?.[action] ?? false;
    }

    return !!sectionPerms[action];
  } catch (e) {
    // If JSON parsing fails, fall back to safe default
    return DEFAULT_PERMISSIONS[section]?.[action] ?? false;
  }
}
