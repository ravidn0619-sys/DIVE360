import { v } from 'convex/values';
import { mutation, query } from './_generated/server';

// שליפת פרופיל הצלילה של המשתמש הנוכחי
export const getDiverProfile = query({
  args: {},
  handler: async (ctx) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) {
      return null;
    }

    const user = await ctx.db
      .query('users')
      .withIndex('by_email', (q) => q.eq('email', identity.email ?? ''))
      .unique();

    if (!user) return null;

    return {
      profileImageUrl: user.profileImageUrl,
      divingLevel: user.divingLevel,
      totalDives: user.totalDives,
      lastDiveDate: user.lastDiveDate,
      experienceYears: user.experienceYears,
    };
  },
});

// עדכון פרופיל הצלילה
export const updateDiverProfile = mutation({
  args: {
    profileImageUrl: v.optional(v.string()),
    divingLevel: v.optional(v.string()),
    totalDives: v.optional(v.number()),
    lastDiveDate: v.optional(v.string()),
    experienceYears: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) {
      throw new Error('לא מחובר למערכת');
    }

    const user = await ctx.db
      .query('users')
      .withIndex('by_email', (q) => q.eq('email', identity.email ?? ''))
      .unique();

    if (!user) {
      throw new Error('משתמש לא נמצא');
    }

    const updates: Record<string, unknown> = {
      updatedAt: Date.now(),
    };
    if (args.profileImageUrl !== undefined)
      updates.profileImageUrl = args.profileImageUrl;
    if (args.divingLevel !== undefined) updates.divingLevel = args.divingLevel;
    if (args.totalDives !== undefined) updates.totalDives = args.totalDives;
    if (args.lastDiveDate !== undefined)
      updates.lastDiveDate = args.lastDiveDate;
    if (args.experienceYears !== undefined)
      updates.experienceYears = args.experienceYears;

    await ctx.db.patch(user._id, updates);
    return user._id;
  },
});
