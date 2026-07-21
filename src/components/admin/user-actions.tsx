"use client";

import { Trash2 } from "lucide-react";
import { deleteUser } from "@/app/actions/userActions";

export function UserActions({ 
  userId, 
  userEmail, 
  currentUserEmail,
  canDelete = true 
}: { 
  userId: string; 
  userEmail: string; 
  currentUserEmail: string;
  canDelete?: boolean;
}) {
  const isSelf = userEmail === currentUserEmail;

  if (isSelf) {
    return <span className="text-xs font-semibold text-gray-400 bg-gray-100 px-2.5 py-1 rounded">Active Session</span>;
  }

  if (!canDelete) {
    return null;
  }

  return (
    <div className="flex items-center justify-end">
      <form 
        action={deleteUser}
        onSubmit={(e) => {
          if (!confirm(`Are you sure you want to delete user "${userEmail}" permanently? This cannot be undone.`)) {
            e.preventDefault();
          }
        }}
      >
        <input type="hidden" name="userId" value={userId} />
        <button
          type="submit"
          className="p-1.5 rounded hover:bg-red-50 text-gray-400 hover:text-red-600 transition-colors flex items-center justify-center"
          title="Delete User"
        >
          <Trash2 size={16} />
        </button>
      </form>
    </div>
  );
}
