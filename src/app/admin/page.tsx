import { AdminShell } from "@/components/admin-shell";
import { GraduationCap, Calendar, Languages, FileText, TrendingUp, TrendingDown, Plus, Activity, AlertCircle } from "lucide-react";
import { prisma } from "@/lib/prisma";

export default async function AdminDashboard() {
  const programCount = await prisma.program.count();
  const eventCount = await prisma.event.count();
  const departmentCount = await prisma.department.count();

  return (
    <AdminShell
      title="System Overview"
      activeHref="/admin"
    >
      {/* Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {/* Stat 1 */}
        <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm relative overflow-hidden">
          <div className="flex justify-between items-start mb-4">
            <div className="w-10 h-10 rounded-lg bg-[#f0f7fb] text-[#105e8a] flex items-center justify-center">
              <GraduationCap size={20} />
            </div>
            <div className="flex items-center gap-1 text-xs font-bold text-emerald-600">
              <TrendingUp size={14} /> +4.5%
            </div>
          </div>
          <div className="text-3xl font-bold text-gray-900 mb-1">{programCount}</div>
          <div className="text-xs font-bold text-gray-500 uppercase tracking-wider">Total Programs</div>
          {/* Sparkline placeholder */}
          <div className="mt-4 h-12 w-full">
            <svg viewBox="0 0 100 30" className="w-full h-full preserve-3d" preserveAspectRatio="none">
              <path d="M0,30 L10,25 L20,28 L30,20 L40,22 L50,15 L60,18 L70,10 L80,12 L90,5 L100,0 L100,30 Z" fill="rgba(16, 185, 129, 0.1)" />
              <path d="M0,30 L10,25 L20,28 L30,20 L40,22 L50,15 L60,18 L70,10 L80,12 L90,5 L100,0" fill="none" stroke="#10b981" strokeWidth="2" />
            </svg>
          </div>
        </div>

        {/* Stat 2 */}
        <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm relative overflow-hidden">
          <div className="flex justify-between items-start mb-4">
            <div className="w-10 h-10 rounded-lg bg-[#f0f7fb] text-[#105e8a] flex items-center justify-center">
              <Calendar size={20} />
            </div>
            <div className="flex items-center gap-1 text-xs font-bold text-emerald-600">
              <TrendingUp size={14} /> +12.1%
            </div>
          </div>
          <div className="text-3xl font-bold text-gray-900 mb-1">{eventCount}</div>
          <div className="text-xs font-bold text-gray-500 uppercase tracking-wider">Active Events</div>
          {/* Sparkline placeholder */}
          <div className="mt-4 h-12 w-full">
            <svg viewBox="0 0 100 30" className="w-full h-full preserve-3d" preserveAspectRatio="none">
              <path d="M0,30 L10,28 L20,25 L30,22 L40,24 L50,15 L60,10 L70,12 L80,5 L90,2 L100,0 L100,30 Z" fill="rgba(16, 185, 129, 0.1)" />
              <path d="M0,30 L10,28 L20,25 L30,22 L40,24 L50,15 L60,10 L70,12 L80,5 L90,2 L100,0" fill="none" stroke="#10b981" strokeWidth="2" />
            </svg>
          </div>
        </div>

        {/* Stat 3 */}
        <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm relative overflow-hidden">
          <div className="flex justify-between items-start mb-4">
            <div className="w-10 h-10 rounded-lg bg-[#fcf0f0] text-[#ef4444] flex items-center justify-center">
              <Languages size={20} />
            </div>
            <div className="flex items-center gap-1 text-xs font-bold text-red-500">
              <TrendingDown size={14} /> -2.3%
            </div>
          </div>
          <div className="text-3xl font-bold text-gray-900 mb-1">54</div>
          <div className="text-xs font-bold text-gray-500 uppercase tracking-wider">Pending Translations</div>
          {/* Sparkline placeholder */}
          <div className="mt-4 h-12 w-full">
            <svg viewBox="0 0 100 30" className="w-full h-full preserve-3d" preserveAspectRatio="none">
              <path d="M0,0 L10,5 L20,3 L30,10 L40,8 L50,15 L60,12 L70,20 L80,18 L90,25 L100,30 L100,30 L0,30 Z" fill="rgba(239, 68, 68, 0.1)" />
              <path d="M0,0 L10,5 L20,3 L30,10 L40,8 L50,15 L60,12 L70,20 L80,18 L90,25 L100,30" fill="none" stroke="#ef4444" strokeWidth="2" />
            </svg>
          </div>
        </div>

        {/* Stat 4 */}
        <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm relative overflow-hidden">
          <div className="flex justify-between items-start mb-4">
            <div className="w-10 h-10 rounded-lg bg-[#f0f7fb] text-[#105e8a] flex items-center justify-center">
              <FileText size={20} />
            </div>
            <div className="flex items-center gap-1 text-xs font-bold text-emerald-600">
              <TrendingUp size={14} /> +8.7%
            </div>
          </div>
          <div className="text-3xl font-bold text-gray-900 mb-1">2,840</div>
          <div className="text-xs font-bold text-gray-500 uppercase tracking-wider">Media Assets</div>
          {/* Sparkline placeholder */}
          <div className="mt-4 h-12 w-full">
            <svg viewBox="0 0 100 30" className="w-full h-full preserve-3d" preserveAspectRatio="none">
              <path d="M0,30 L20,25 L40,20 L60,22 L80,10 L100,0 L100,30 Z" fill="rgba(16, 185, 129, 0.1)" />
              <path d="M0,30 L20,25 L40,20 L60,22 L80,10 L100,0" fill="none" stroke="#10b981" strokeWidth="2" />
            </svg>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        {/* Left Column (Charts & Activity) */}
        <div className="xl:col-span-2 space-y-8">
          
          {/* Platform Engagement */}
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h2 className="text-lg font-bold text-[#105e8a]">Platform Engagement</h2>
                <p className="text-sm text-gray-500 mt-1">Daily visits and program applications (Last 7 Days)</p>
              </div>
              <button className="text-xs font-bold text-[#105e8a] bg-[#f0f7fb] px-3 py-1.5 rounded hover:bg-[#e1f0f8] transition-colors">
                Live Report
              </button>
            </div>
            
            {/* Chart Placeholder */}
            <div className="h-64 w-full relative border-b border-gray-100 pb-6 mb-2">
              <div className="absolute left-0 inset-y-0 flex flex-col justify-between text-[10px] text-gray-400 font-medium py-2 pb-8">
                <span>8000</span>
                <span>6000</span>
                <span>4000</span>
                <span>2000</span>
                <span>0</span>
              </div>
              <div className="ml-10 h-full relative">
                {/* Horizontal grid lines */}
                <div className="absolute inset-x-0 top-0 border-t border-gray-100 border-dashed"></div>
                <div className="absolute inset-x-0 top-1/4 border-t border-gray-100 border-dashed"></div>
                <div className="absolute inset-x-0 top-2/4 border-t border-gray-100 border-dashed"></div>
                <div className="absolute inset-x-0 top-3/4 border-t border-gray-100 border-dashed"></div>
                <div className="absolute inset-x-0 bottom-6 border-t border-gray-100 border-dashed"></div>
                
                {/* X-axis labels */}
                <div className="absolute left-0 right-0 bottom-0 flex justify-between text-[10px] text-gray-400 font-medium px-4">
                  <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
                </div>
                
                {/* Lines */}
                <div className="absolute inset-0 bottom-6 left-0 right-0">
                  <svg viewBox="0 0 100 100" className="w-full h-full preserve-3d" preserveAspectRatio="none">
                    {/* Blue line */}
                    <path d="M0,45 C15,50 25,50 35,40 C45,30 55,40 65,35 C75,30 80,80 90,85 C95,87 100,88 100,88" fill="none" stroke="#2b88c4" strokeWidth="2.5" />
                    {/* Red line */}
                    <path d="M0,95 C15,95 25,93 35,95 C45,97 55,92 65,94 C75,96 80,98 90,99 C95,99 100,99 100,99" fill="none" stroke="#ef4444" strokeWidth="2" />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
            <h2 className="text-lg font-bold text-[#105e8a]">Recent Activity</h2>
            <p className="text-sm text-gray-500 mt-1 mb-6">Monitor content updates and system changes in real-time</p>
            
            <div className="space-y-0 divide-y divide-gray-100">
              <div className="py-4 flex gap-4 items-start">
                <img src="https://i.pravatar.cc/150?u=sarah" alt="" className="w-10 h-10 rounded-full object-cover" />
                <div>
                  <p className="text-sm text-gray-900"><span className="font-bold">Sarah Jenkins</span> published a new program <span className="font-bold text-[#105e8a]">M.Sc. Artificial Intelligence</span></p>
                  <p className="text-xs text-gray-500 font-medium mt-1 flex items-center gap-1">
                    <Activity size={12} /> 12 MINUTES AGO
                  </p>
                </div>
              </div>
              
              <div className="py-4 flex gap-4 items-start">
                <img src="https://i.pravatar.cc/150?u=michael" alt="" className="w-10 h-10 rounded-full object-cover" />
                <div>
                  <p className="text-sm text-gray-900"><span className="font-bold">Michael Chen</span> updated translation for <span className="font-bold text-[#105e8a]">Campus Map (French)</span></p>
                  <p className="text-xs text-gray-500 font-medium mt-1 flex items-center gap-1">
                    <Activity size={12} /> 45 MINUTES AGO
                  </p>
                </div>
              </div>
              
              <div className="py-4 flex gap-4 items-start">
                <div className="w-10 h-10 rounded-full bg-gray-900 text-white flex items-center justify-center flex-shrink-0">
                  <AlertCircle size={20} />
                </div>
                <div>
                  <p className="text-sm text-gray-900"><span className="font-bold">System</span> flagged expired event <span className="font-bold text-[#105e8a]">Alumni Summer Meetup 2023</span></p>
                  <p className="text-xs text-gray-500 font-medium mt-1 flex items-center gap-1">
                    <Activity size={12} /> 2 HOURS AGO
                  </p>
                </div>
              </div>
              
              <div className="py-4 flex gap-4 items-start">
                <img src="https://i.pravatar.cc/150?u=elena" alt="" className="w-10 h-10 rounded-full object-cover" />
                <div>
                  <p className="text-sm text-gray-900"><span className="font-bold">Elena Rodriguez</span> uploaded 12 new images to <span className="font-bold text-[#105e8a]">Department of Architecture</span></p>
                  <p className="text-xs text-gray-500 font-medium mt-1 flex items-center gap-1">
                    <Activity size={12} /> 5 HOURS AGO
                  </p>
                </div>
              </div>
            </div>
            
            <div className="mt-4 text-center">
              <button className="text-xs font-bold text-[#105e8a] hover:underline uppercase tracking-wider">
                View Audit Logs
              </button>
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-8">
          
          {/* Quick Actions */}
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="p-6 border-b-2 border-[#ef4444]">
              <h2 className="text-lg font-bold text-[#105e8a] flex items-center gap-2">
                <Plus size={18} className="text-[#ef4444]" /> Quick Actions
              </h2>
              <p className="text-sm text-gray-500 mt-1">Shortcut to create new content items</p>
            </div>
            
            <div className="p-6 space-y-4">
              <button className="w-full flex items-start gap-4 p-4 rounded-lg border border-red-100 bg-[#fdf2f2] hover:bg-[#fce8e8] transition-colors text-left group">
                <div className="w-8 h-8 rounded bg-white text-[#ef4444] flex items-center justify-center flex-shrink-0 shadow-sm">
                  <GraduationCap size={16} />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-gray-900 group-hover:text-[#ef4444] transition-colors">Create Program</h3>
                  <p className="text-xs text-gray-500 mt-0.5">Launch a new academic degree</p>
                </div>
              </button>
              
              <button className="w-full flex items-start gap-4 p-4 rounded-lg border border-gray-100 hover:border-gray-300 hover:bg-gray-50 transition-colors text-left">
                <div className="w-8 h-8 rounded bg-white text-gray-400 border border-gray-200 flex items-center justify-center flex-shrink-0">
                  <Calendar size={16} />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-gray-900">New Event</h3>
                  <p className="text-xs text-gray-500 mt-0.5">Schedule campus activities</p>
                </div>
              </button>
              
              <button className="w-full flex items-start gap-4 p-4 rounded-lg border border-red-100 bg-[#fdf2f2] hover:bg-[#fce8e8] transition-colors text-left group">
                <div className="w-8 h-8 rounded bg-white text-[#ef4444] flex items-center justify-center flex-shrink-0 shadow-sm">
                  <Languages size={16} />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-gray-900 group-hover:text-[#ef4444] transition-colors">Translation Batch</h3>
                  <p className="text-xs text-gray-500 mt-0.5">Update global site strings</p>
                </div>
              </button>
            </div>
          </div>

          {/* Upcoming Deadlines */}
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
            <h2 className="text-lg font-bold text-[#105e8a]">Upcoming Deadlines</h2>
            <p className="text-sm text-gray-500 mt-1 mb-6">Critical dates for site content</p>
            
            <div className="space-y-5">
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-bold text-gray-900">Fall 2024 Enrollment Close</span>
                  <span className="text-xs font-bold text-[#ef4444]">2 Days Left</span>
                </div>
                <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
                  <div className="h-full bg-[#ef4444] w-[90%]"></div>
                </div>
              </div>
              
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-bold text-gray-900">Annual Audit Submission</span>
                  <span className="text-xs font-bold text-gray-900">1 Week Left</span>
                </div>
                <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
                  <div className="h-full bg-gray-800 w-[70%]"></div>
                </div>
              </div>
              
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-bold text-gray-900">Media Library Cleanup</span>
                  <span className="text-xs font-bold text-[#105e8a]">In Progress</span>
                </div>
                <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
                  <div className="h-full bg-[#105e8a] w-[35%]"></div>
                </div>
              </div>
            </div>
            
            <button className="w-full mt-6 py-3 border border-gray-200 rounded-lg text-xs font-bold text-gray-600 hover:bg-gray-50 transition-colors uppercase tracking-wider">
              Full Calendar View
            </button>
            
            <div className="mt-6 pt-6 border-t border-gray-100 flex justify-between items-center text-xs text-gray-400 font-medium">
              <span>SYNC STATUS: HEALTHY</span>
              <Activity size={14} className="animate-pulse" />
            </div>
          </div>
          
        </div>
      </div>
    </AdminShell>
  );
}
