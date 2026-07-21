import { AdminShell, AdminButton } from "@/components/admin-shell";
import { Plus, Download, ChevronDown, Users, CheckCircle2, PauseCircle, GraduationCap, Search, Edit2, Eye, MoreVertical } from "lucide-react";
import Link from "next/link";

export default function StudentsPage() {
  return (
    <AdminShell
      title="Student Directory"
      eyebrow="Student Directory"
      activeHref="/admin/students"
      actions={
        <>
          <AdminButton variant="outline">
            <Download size={16} /> Export List
          </AdminButton>
          <AdminButton variant="primary">
            <Plus size={16} /> Add Student
          </AdminButton>
        </>
      }
    >
      <p className="text-gray-500 text-sm -mt-4 mb-8">View and manage student records, enrollments, and academic status.</p>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="bg-white rounded-lg border border-gray-200 p-4 flex items-center justify-between shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded bg-[#f0f7fb] text-[#105e8a] flex items-center justify-center">
              <Users size={20} />
            </div>
            <div>
              <p className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Total Students</p>
              <p className="text-2xl font-bold text-gray-900 leading-tight">12,450</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg border border-gray-200 p-4 flex items-center justify-between shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded bg-[#ecfdf5] text-emerald-600 flex items-center justify-center">
              <CheckCircle2 size={20} />
            </div>
            <div>
              <p className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Active Enrollment</p>
              <p className="text-2xl font-bold text-gray-900 leading-tight">11,820</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg border border-gray-200 p-4 flex items-center justify-between shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded bg-[#fff7ed] text-orange-500 flex items-center justify-center">
              <PauseCircle size={20} />
            </div>
            <div>
              <p className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">On Leave</p>
              <p className="text-2xl font-bold text-gray-900 leading-tight">450</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg border border-gray-200 p-4 flex items-center justify-between shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded bg-[#fdf4ff] text-purple-600 flex items-center justify-center">
              <GraduationCap size={20} />
            </div>
            <div>
              <p className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Alumni</p>
              <p className="text-2xl font-bold text-gray-900 leading-tight">45,200</p>
            </div>
          </div>
        </div>
      </div>

      {/* Table Section */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        {/* Filters */}
        <div className="p-4 border-b border-gray-200 flex flex-col lg:flex-row lg:items-center gap-4 bg-gray-50">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
            <input 
              type="text" 
              placeholder="Search by student name, ID, or email..." 
              className="w-full pl-9 pr-4 py-2 border border-gray-200 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-[#105e8a]/20"
            />
          </div>
          
          <div className="flex flex-wrap items-center gap-3 lg:ml-auto">
            <div className="relative">
              <select className="appearance-none bg-white border border-gray-200 rounded-md py-2 pl-3 pr-10 text-sm font-medium text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#105e8a]/20">
                <option>Enrollment Year</option>
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={16} />
            </div>
            
            <div className="relative">
              <select className="appearance-none bg-white border border-gray-200 rounded-md py-2 pl-3 pr-10 text-sm font-medium text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#105e8a]/20">
                <option>Program</option>
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={16} />
            </div>
            
            <div className="relative">
              <select className="appearance-none bg-white border border-gray-200 rounded-md py-2 pl-3 pr-10 text-sm font-medium text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#105e8a]/20">
                <option>Status</option>
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={16} />
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[1000px]">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="px-6 py-4 w-10">
                  <input type="checkbox" className="w-4 h-4 text-[#105e8a] border-gray-300 rounded focus:ring-[#105e8a]" />
                </th>
                <th className="px-6 py-3 text-xs font-bold text-gray-700">Student ID</th>
                <th className="px-6 py-3 text-xs font-bold text-gray-700">Name & Contact</th>
                <th className="px-6 py-3 text-xs font-bold text-gray-700">Program</th>
                <th className="px-6 py-3 text-xs font-bold text-gray-700">Year</th>
                <th className="px-6 py-3 text-xs font-bold text-gray-700">Status</th>
                <th className="px-6 py-3 text-xs font-bold text-gray-700 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              <tr className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4">
                  <input type="checkbox" className="w-4 h-4 text-[#105e8a] border-gray-300 rounded focus:ring-[#105e8a]" />
                </td>
                <td className="px-6 py-4"><span className="text-sm font-bold text-gray-900">TSHE-24-001</span></td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-gray-200 overflow-hidden flex-shrink-0">
                      <img src="https://i.pravatar.cc/100?img=1" alt="Emma Thompson" className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <p className="font-bold text-[#105e8a] text-sm">Emma Thompson</p>
                      <p className="text-xs text-gray-500 mt-0.5">emma.t@tshe.edu</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className="text-sm font-medium text-gray-900">B.Sc. Computer Science</span>
                </td>
                <td className="px-6 py-4">
                  <span className="text-sm text-gray-600">Year 1</span>
                </td>
                <td className="px-6 py-4">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span> Active
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex items-center justify-end gap-2 text-gray-400">
                    <button className="p-1.5 hover:text-gray-900 transition-colors"><Edit2 size={16} /></button>
                    <button className="p-1.5 hover:text-gray-900 transition-colors"><Eye size={16} /></button>
                    <button className="p-1.5 hover:text-gray-900 transition-colors"><MoreVertical size={16} /></button>
                  </div>
                </td>
              </tr>
              
              <tr className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4">
                  <input type="checkbox" className="w-4 h-4 text-[#105e8a] border-gray-300 rounded focus:ring-[#105e8a]" />
                </td>
                <td className="px-6 py-4"><span className="text-sm font-bold text-gray-900">TSHE-23-402</span></td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-gray-200 overflow-hidden flex-shrink-0">
                      <img src="https://i.pravatar.cc/100?img=11" alt="Michael Chen" className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <p className="font-bold text-[#105e8a] text-sm">Michael Chen</p>
                      <p className="text-xs text-gray-500 mt-0.5">michael.c@tshe.edu</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className="text-sm font-medium text-gray-900">Master of Business Admin</span>
                </td>
                <td className="px-6 py-4">
                  <span className="text-sm text-gray-600">Year 2</span>
                </td>
                <td className="px-6 py-4">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span> Active
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex items-center justify-end gap-2 text-gray-400">
                    <button className="p-1.5 hover:text-gray-900 transition-colors"><Edit2 size={16} /></button>
                    <button className="p-1.5 hover:text-gray-900 transition-colors"><Eye size={16} /></button>
                    <button className="p-1.5 hover:text-gray-900 transition-colors"><MoreVertical size={16} /></button>
                  </div>
                </td>
              </tr>
              
              <tr className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4">
                  <input type="checkbox" className="w-4 h-4 text-[#105e8a] border-gray-300 rounded focus:ring-[#105e8a]" />
                </td>
                <td className="px-6 py-4"><span className="text-sm font-bold text-gray-900">TSHE-22-115</span></td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-gray-200 overflow-hidden flex-shrink-0">
                      <img src="https://i.pravatar.cc/100?img=5" alt="Sarah Williams" className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <p className="font-bold text-[#105e8a] text-sm">Sarah Williams</p>
                      <p className="text-xs text-gray-500 mt-0.5">sarah.w@tshe.edu</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className="text-sm font-medium text-gray-900">B.A. Digital Media</span>
                </td>
                <td className="px-6 py-4">
                  <span className="text-sm text-gray-600">Year 3</span>
                </td>
                <td className="px-6 py-4">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-orange-50 text-orange-700 text-xs font-bold">
                    <span className="w-1.5 h-1.5 rounded-full bg-orange-500"></span> Leave of Absence
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex items-center justify-end gap-2 text-gray-400">
                    <button className="p-1.5 hover:text-gray-900 transition-colors"><Edit2 size={16} /></button>
                    <button className="p-1.5 hover:text-gray-900 transition-colors"><Eye size={16} /></button>
                    <button className="p-1.5 hover:text-gray-900 transition-colors"><MoreVertical size={16} /></button>
                  </div>
                </td>
              </tr>
              
              <tr className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4">
                  <input type="checkbox" className="w-4 h-4 text-[#105e8a] border-gray-300 rounded focus:ring-[#105e8a]" />
                </td>
                <td className="px-6 py-4"><span className="text-sm font-bold text-gray-900">TSHE-21-890</span></td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-gray-200 overflow-hidden flex-shrink-0">
                      <img src="https://i.pravatar.cc/100?img=12" alt="David Garcia" className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <p className="font-bold text-[#105e8a] text-sm">David Garcia</p>
                      <p className="text-xs text-gray-500 mt-0.5">david.g@tshe.edu</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className="text-sm font-medium text-gray-900">Ph.D. Theoretical Physics</span>
                </td>
                <td className="px-6 py-4">
                  <span className="text-sm text-gray-600">Year 4</span>
                </td>
                <td className="px-6 py-4">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span> Active
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex items-center justify-end gap-2 text-gray-400">
                    <button className="p-1.5 hover:text-gray-900 transition-colors"><Edit2 size={16} /></button>
                    <button className="p-1.5 hover:text-gray-900 transition-colors"><Eye size={16} /></button>
                    <button className="p-1.5 hover:text-gray-900 transition-colors"><MoreVertical size={16} /></button>
                  </div>
                </td>
              </tr>
              
              <tr className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4">
                  <input type="checkbox" className="w-4 h-4 text-[#105e8a] border-gray-300 rounded focus:ring-[#105e8a]" />
                </td>
                <td className="px-6 py-4"><span className="text-sm font-bold text-gray-900">TSHE-24-055</span></td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-gray-200 overflow-hidden flex-shrink-0">
                      <img src="https://i.pravatar.cc/100?img=9" alt="Aisha Patel" className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <p className="font-bold text-[#105e8a] text-sm">Aisha Patel</p>
                      <p className="text-xs text-gray-500 mt-0.5">aisha.p@tshe.edu</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className="text-sm font-medium text-gray-900">Diploma in Culinary Arts</span>
                </td>
                <td className="px-6 py-4">
                  <span className="text-sm text-gray-600">Year 1</span>
                </td>
                <td className="px-6 py-4">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span> Active
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex items-center justify-end gap-2 text-gray-400">
                    <button className="p-1.5 hover:text-gray-900 transition-colors"><Edit2 size={16} /></button>
                    <button className="p-1.5 hover:text-gray-900 transition-colors"><Eye size={16} /></button>
                    <button className="p-1.5 hover:text-gray-900 transition-colors"><MoreVertical size={16} /></button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="p-4 border-t border-gray-200 flex items-center justify-between bg-white">
          <p className="text-sm text-gray-500 font-medium">Showing <span className="font-bold text-gray-900">1 to 5</span> of <span className="font-bold text-gray-900">12,450</span> results</p>
          <div className="flex gap-1">
            <button className="px-3 py-1 text-sm font-medium text-gray-500 hover:text-gray-700">Previous</button>
            <button className="w-8 h-8 rounded bg-[#105e8a] text-white text-sm font-medium flex items-center justify-center">1</button>
            <button className="w-8 h-8 rounded bg-white border border-gray-200 text-gray-600 text-sm font-medium flex items-center justify-center hover:bg-gray-50">2</button>
            <button className="w-8 h-8 rounded bg-white border border-gray-200 text-gray-600 text-sm font-medium flex items-center justify-center hover:bg-gray-50">3</button>
            <span className="px-2 py-1 text-sm font-medium text-gray-500 flex items-center">...</span>
            <button className="px-3 py-1 text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded border border-transparent">2490</button>
            <button className="px-3 py-1 text-sm font-medium text-gray-700 hover:text-gray-900">Next</button>
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
