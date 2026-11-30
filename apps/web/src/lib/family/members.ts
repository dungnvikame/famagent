import type { AdultMember, ChildProfile, FamilyProfile, MemberLook } from "../experience/types.ts";
import { AVATAR_COLORS, COVER_THEMES, MEMBER_ROLES } from "../experience/types.ts";

/**
 * Family page members: the adults (household.members, or placeholders from adultsCount) and the children, each with a
 * look (emoji + colour) that a photo in member_avatars can override. Pure; the page and tests share it.
 */
export type AvatarColor = (typeof AVATAR_COLORS)[number];
export type MemberRole = (typeof MEMBER_ROLES)[number];
export type CoverTheme = (typeof COVER_THEMES)[number];

export const ROLE_LABELS: Record<MemberRole, string> = { dad: "Bố", mom: "Mẹ", grandpa: "Ông", grandma: "Bà", caregiver: "Người chăm bé", other: "Người lớn" };
/** Material Design 3 tonal palette per member colour (ink ≥ 4.5:1 on the tonal container). */
export const COLOR_STYLES: Record<AvatarColor, { grad: string; tint: string; ink: string; dot: string; label: string }> = {
  sunset: { grad: "#c45127", tint: "#ffdbd0", ink: "#7c2c10", dot: "#c45127", label: "Hoàng hôn" },
  peach: { grad: "#b84a45", tint: "#ffdad7", ink: "#7b2623", dot: "#b84a45", label: "Đào" },
  lilac: { grad: "#5d4bb7", tint: "#e6deff", ink: "#2e1f78", dot: "#5d4bb7", label: "Tím" },
  ocean: { grad: "#1a68b8", tint: "#d4e6ff", ink: "#0f427a", dot: "#1a68b8", label: "Biển" },
  mint: { grad: "#146c43", tint: "#ccf2dc", ink: "#0a472a", dot: "#146c43", label: "Bạc hà" },
  rose: { grad: "#a83362", tint: "#ffd8e6", ink: "#6e183b", dot: "#a83362", label: "Hồng" },
  sky: { grad: "#166b82", tint: "#cceef8", ink: "#0d4858", dot: "#166b82", label: "Trời" },
  ink: { grad: "#483d8b", tint: "#e4e0f9", ink: "#261d5c", dot: "#483d8b", label: "Mực" },
};
export const COVER_STYLES: Record<CoverTheme, { label: string; background: string }> = {
  aurora: { label: "Cực quang", background: "#f2edfa" },
  sunrise: { label: "Bình minh", background: "#fff0e8" },
  garden: { label: "Khu vườn", background: "#eaf7ee" },
  ocean: { label: "Đại dương", background: "#ebf4ff" },
  night: { label: "Đêm sao", background: "#ecebfa" },
};
/** Emoji choices for avatars (no text, so nothing personal leaks through them). */
export const AVATAR_EMOJIS = ["👶", "🧒", "👧", "👦", "👩", "👨", "👵", "👴", "🐻", "🐰", "🦊", "🐼", "🐯", "🐥", "🦄", "🐳", "🌻", "⭐", "🌈", "🍀"] as const;

const CHILD_ORDER: AvatarColor[] = ["sunset", "mint", "ocean", "rose", "sky"];
const ADULT_ORDER: AvatarColor[] = ["ink", "lilac", "peach", "ocean", "mint", "rose", "sky", "sunset", "ink", "lilac"];

/** Adults as stored, or "me" plus placeholders so the avatar row matches adultsCount before anyone edits it. */
export function adultMembers(profile: FamilyProfile): AdultMember[] {
  const stored = profile.household?.members;
  if (stored?.length) return stored;
  const count = Math.max(1, Math.min(10, profile.adultsCount ?? 1));
  return Array.from({ length: count }, (_, index) => ({ id: index === 0 ? "me" : `adult-${index + 1}` }));
}

/** Writes the adults back; adultsCount always follows the list. */
export function withMembers(profile: FamilyProfile, members: AdultMember[]): FamilyProfile {
  return { ...profile, adultsCount: members.length, household: { ...profile.household, members } };
}

export function adultLook(member: AdultMember, index: number): { color: AvatarColor; emoji?: string } {
  return { color: member.color ?? ADULT_ORDER[index % ADULT_ORDER.length], emoji: member.emoji };
}
export function childLook(profile: FamilyProfile, child: ChildProfile, index: number): { color: AvatarColor; emoji?: string } {
  const look: MemberLook = profile.household?.looks?.[child.id] ?? {};
  return { color: look.color ?? CHILD_ORDER[index % CHILD_ORDER.length], emoji: look.emoji };
}
export function withChildLook(profile: FamilyProfile, childId: string, look: MemberLook): FamilyProfile {
  const looks = { ...profile.household?.looks, [childId]: look };
  return { ...profile, household: { ...profile.household, looks } };
}

/** "Bạn", the role, or a numbered fallback. `accountName` fills "me" when the family never named it. */
export function adultName(member: AdultMember, index: number, accountName?: string): string {
  if (member.name) return member.name;
  if (member.id === "me" && accountName) return accountName;
  return member.role ? ROLE_LABELS[member.role] : index === 0 ? "Bạn" : `Người lớn ${index + 1}`;
}
export const childName = (child: ChildProfile, index: number) => child.name || `Bé ${index + 1}`;
/** First letter for the avatar bubble. */
export const initialOf = (name: string) => (name.trim()[0] ?? "?").toLocaleUpperCase("vi");

export const newMemberId = () => `m-${Math.random().toString(36).slice(2, 10)}`;

export const SENSITIVITY_LABELS = { sensitive_skin: "Da nhạy cảm", rash_prone: "Dễ hăm", fragrance_free: "Cần không hương liệu" } as const;
