"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { GraduationCap, Mail, Lock, Eye, Globe, Grid, ShieldCheck } from "lucide-react";

export default function AdminLogin() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await signIn("credentials", {
        redirect: false,
        email,
        password,
      });

      if (res?.error) {
        setError("Invalid credentials. Please try again.");
      } else {
        router.push("/admin");
        router.refresh();
      }
    } catch (err) {
      setError("An unexpected error occurred.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f8f9fc] flex flex-col items-center justify-center p-4 font-sans relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent opacity-60"></div>
      
      <div className="z-10 w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-[#105e8a] text-white mb-4 shadow-sm">
            <GraduationCap size={24} />
          </div>
          <h1 className="text-xl font-bold text-gray-900">TSHE Campus</h1>
          <p className="text-sm text-gray-500 mt-1">Administrative Control Center</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-6 border-b border-gray-100 text-center">
            <h2 className="text-lg font-bold text-[#105e8a]">Welcome Back</h2>
            <p className="text-sm text-gray-500 mt-1">Please sign in to access your administrative dashboard</p>
          </div>

          <form onSubmit={handleSubmit} className="p-6 space-y-5">
            {error && (
              <div className="bg-red-50 text-red-600 p-3 rounded-md text-sm font-medium border border-red-100">
                {error}
              </div>
            )}
            
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1.5">Administrative Email</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                <input 
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@university.edu"
                  required
                  className="w-full pl-9 pr-3 py-2 border border-gray-200 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-[#105e8a]/20 focus:border-[#105e8a] transition-all"
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="text-xs font-bold text-gray-700">Security Password</label>
                <a href="#" className="text-xs font-bold text-[#105e8a] hover:underline">Forgot Password?</a>
              </div>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                <input 
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  className="w-full pl-9 pr-9 py-2 border border-gray-200 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-[#105e8a]/20 focus:border-[#105e8a] transition-all"
                />
                <button type="button" className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                  <Eye size={16} />
                </button>
              </div>
            </div>

            <div className="flex items-center">
              <input type="checkbox" id="remember" className="w-4 h-4 text-[#105e8a] border-gray-300 rounded focus:ring-[#105e8a]" />
              <label htmlFor="remember" className="ml-2 text-sm text-gray-600">Keep me signed in for 30 days</label>
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 bg-[#ef4444] hover:bg-[#dc2626] text-white font-bold py-2.5 rounded-md text-sm transition-colors shadow-sm disabled:opacity-70"
            >
              {loading ? "Signing in..." : "Sign In to Dashboard \u2192"}
            </button>

            <div className="relative py-2">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-200"></div>
              </div>
              <div className="relative flex justify-center text-xs">
                <span className="bg-white px-3 text-gray-500 font-bold tracking-wider uppercase">Enterprise SSO Login</span>
              </div>
            </div>

            <div className="space-y-3">
              <button type="button" className="w-full flex items-center justify-center gap-2 bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 font-medium py-2 rounded-md text-sm transition-colors shadow-sm">
                <Globe size={16} />
                Continue with Google
              </button>
              <button type="button" className="w-full flex items-center justify-center gap-2 bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 font-medium py-2 rounded-md text-sm transition-colors shadow-sm">
                <Grid size={16} />
                Continue with Microsoft Azure
              </button>
            </div>
          </form>

          <div className="bg-gray-50 p-6 border-t border-gray-100 text-center">
            <div className="flex items-center justify-center gap-1.5 text-gray-500 mb-2">
              <ShieldCheck size={14} />
              <span className="text-xs font-bold">Secure Administrative Portal</span>
            </div>
            <p className="text-[10px] text-gray-400 leading-relaxed max-w-xs mx-auto">
              Unauthorized access to this system is prohibited and subject to university policy and local laws. All activities are monitored.
            </p>
          </div>
        </div>

        <div className="mt-8 text-center text-xs text-gray-500">
          <p>© 2026 TSHE Campus Administration Panel</p>
          <div className="flex items-center justify-center gap-3 mt-2">
            <a href="#" className="text-[#105e8a] hover:underline">Help Center</a>
            <span className="text-gray-300">•</span>
            <a href="#" className="text-[#105e8a] hover:underline">IT Support</a>
            <span className="text-gray-300">•</span>
            <a href="#" className="text-[#105e8a] hover:underline">Privacy Policy</a>
          </div>
        </div>
      </div>
      
      <div className="absolute bottom-4 right-4 z-10">
        <span className="px-3 py-1 bg-white border border-gray-200 rounded-full text-[10px] text-gray-500 font-medium shadow-sm">
          v2.4.0-STABLE
        </span>
      </div>
    </div>
  );
}
