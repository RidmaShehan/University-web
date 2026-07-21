"use client";

import { useActionState, useState } from "react";
import { Save, Eye, EyeOff, ShieldCheck } from "lucide-react";
import { updateProfile } from "@/app/actions/profileActions";

export function ProfileForm({ initialUser }: { initialUser: any }) {
  const [state, formAction, isPending] = useActionState(updateProfile, null);
  const [showPassword, setShowPassword] = useState(false);
  const [avatarUrl, setAvatarUrl] = useState(initialUser?.avatar || "https://i.pravatar.cc/150?u=admin");

  return (
    <form action={formAction} className="space-y-6">
      {state?.success && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-lg flex items-center gap-2 text-sm font-semibold animate-fade-in">
          <svg className="w-5 h-5 text-emerald-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span>Admin Profile updated successfully!</span>
        </div>
      )}
      {state?.error && (
        <div className="p-4 bg-rose-50 border border-rose-200 text-rose-800 rounded-lg flex items-center gap-2 text-sm font-semibold animate-fade-in">
          <svg className="w-5 h-5 text-rose-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span>{state.error}</span>
        </div>
      )}

      <div className="flex justify-end">
        <button 
          type="submit" 
          disabled={isPending}
          className="flex items-center gap-2 bg-[var(--brand-blue)] text-white px-5 py-2.5 rounded-md hover:bg-blue-800 disabled:opacity-55 disabled:cursor-not-allowed transition-colors font-semibold text-sm shadow-sm"
        >
          <Save size={16} /> 
          {isPending ? "Saving..." : "Save changes"}
        </button>
      </div>

      <div className="grid gap-6 lg:grid-cols-[260px_1fr] border-none p-0 m-0">
        {/* Avatar Sidebar Preview */}
        <div className="rounded-lg border border-[var(--line)] bg-white p-5 flex flex-col items-center justify-center text-center space-y-4">
          <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">Avatar Preview</span>
          <div className="size-32 rounded-full overflow-hidden border-2 border-gray-100 shadow-inner bg-gray-50">
            <img 
              src={avatarUrl} 
              alt="Avatar Preview" 
              className="w-full h-full object-cover" 
              onError={() => setAvatarUrl("https://i.pravatar.cc/150?u=admin")}
            />
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1 bg-blue-50 text-[var(--brand-blue)] rounded-full text-[10px] font-bold uppercase tracking-wider">
            <ShieldCheck size={13} /> {initialUser?.role || "Campus Admin"}
          </div>
        </div>

        {/* Form Fields */}
        <div className="rounded-lg border border-[var(--line)] bg-white p-6 space-y-5">
          <h2 className="font-semibold text-[var(--ink)] text-lg border-b border-[var(--line)] pb-3">Security & Details</h2>
          
          <div className="grid sm:grid-cols-2 gap-4">
            <label className="grid gap-2 text-sm font-semibold text-[var(--ink)]">
              Display Name
              <input 
                name="name"
                defaultValue={initialUser?.name || "Admin User"}
                className="h-11 rounded-md border border-[var(--line)] px-3 text-sm font-normal text-[var(--muted)] outline-none focus:border-[var(--brand-blue)]" 
                placeholder="e.g. John Doe"
                required
              />
            </label>

            <label className="grid gap-2 text-sm font-semibold text-[var(--ink)]">
              Email Address
              <input 
                type="email"
                name="email"
                defaultValue={initialUser?.email || ""}
                className="h-11 rounded-md border border-[var(--line)] px-3 text-sm font-normal text-[var(--muted)] outline-none focus:border-[var(--brand-blue)]" 
                placeholder="admin@university.edu"
                required
              />
            </label>
          </div>

          <label className="grid gap-2 text-sm font-semibold text-[var(--ink)]">
            Avatar Image URL
            <input 
              name="avatar"
              value={avatarUrl}
              onChange={(e) => setAvatarUrl(e.target.value)}
              className="h-11 rounded-md border border-[var(--line)] px-3 text-sm font-normal text-[var(--muted)] outline-none focus:border-[var(--brand-blue)]" 
              placeholder="Paste absolute image web address link"
            />
          </label>

          <label className="grid gap-2 text-sm font-semibold text-[var(--ink)] relative">
            Change Password
            <div className="relative">
              <input 
                type={showPassword ? "text" : "password"}
                name="password"
                className="w-full h-11 rounded-md border border-[var(--line)] pl-3 pr-10 text-sm font-normal text-[var(--muted)] outline-none focus:border-[var(--brand-blue)]" 
                placeholder="Leave blank to keep current password"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-650 transition-colors"
                title={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
            <p className="text-[10px] text-gray-400 font-semibold mt-0.5">Must be at least 6 characters. Optional.</p>
          </label>
        </div>
      </div>
    </form>
  );
}
