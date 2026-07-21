import { AdminShell, AdminButton } from "@/components/admin-shell";
import { Download, Filter, TrendingUp, Users, PieChart, Calendar, ChevronRight } from "lucide-react";
import Link from "next/link";

export default function EnrollmentPage() {
  return (
    <AdminShell
      title="Enrollment & Demographics"
      eyebrow="Enrollment Dashboard"
      activeHref="/admin/enrollment"
      actions={
        <>
          <AdminButton variant="outline">
            <Download size={16} /> Download Report
          </AdminButton>
          <AdminButton variant="outline">
            <Filter size={16} /> Filter Data
          </AdminButton>
        </>
      }
    >
      <p className="text-gray-500 text-sm -mt-4 mb-8">Analyze student enrollment trends, demographics, and retention rates.</p>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Trend Chart */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="font-bold text-gray-900">Enrollment Trends (2019-2024)</h3>
              <p className="text-xs text-gray-500 mt-1">Total enrollments across all programs</p>
            </div>
            <div className="p-2 bg-blue-50 text-[#105e8a] rounded-lg">
              <TrendingUp size={20} />
            </div>
          </div>
          
          <div className="h-64 flex items-end gap-4 mt-8 pb-6 border-b border-gray-100">
            {/* Simple CSS Bar Chart Representation */}
            <div className="flex-1 flex flex-col items-center gap-2 group">
              <div className="w-full bg-blue-100 rounded-t-sm h-[40%] group-hover:bg-blue-200 transition-colors relative">
                <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity">8.5k</div>
              </div>
              <span className="text-xs font-medium text-gray-500">2019</span>
            </div>
            <div className="flex-1 flex flex-col items-center gap-2 group">
              <div className="w-full bg-blue-100 rounded-t-sm h-[45%] group-hover:bg-blue-200 transition-colors relative">
                <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity">9.2k</div>
              </div>
              <span className="text-xs font-medium text-gray-500">2020</span>
            </div>
            <div className="flex-1 flex flex-col items-center gap-2 group">
              <div className="w-full bg-blue-100 rounded-t-sm h-[55%] group-hover:bg-blue-200 transition-colors relative">
                <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity">10.1k</div>
              </div>
              <span className="text-xs font-medium text-gray-500">2021</span>
            </div>
            <div className="flex-1 flex flex-col items-center gap-2 group">
              <div className="w-full bg-[#105e8a] rounded-t-sm h-[65%] shadow-sm relative">
                <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity">11.4k</div>
              </div>
              <span className="text-xs font-bold text-gray-900">2022</span>
            </div>
            <div className="flex-1 flex flex-col items-center gap-2 group">
              <div className="w-full bg-blue-100 rounded-t-sm h-[80%] group-hover:bg-blue-200 transition-colors relative">
                <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity">12.1k</div>
              </div>
              <span className="text-xs font-medium text-gray-500">2023</span>
            </div>
            <div className="flex-1 flex flex-col items-center gap-2 group">
              <div className="w-full bg-blue-100 rounded-t-sm h-[90%] group-hover:bg-blue-200 transition-colors relative">
                <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity">12.4k</div>
              </div>
              <span className="text-xs font-medium text-gray-500">2024</span>
            </div>
          </div>
        </div>

        {/* Demographics Chart */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="font-bold text-gray-900">Student Demographics</h3>
              <p className="text-xs text-gray-500 mt-1">Domestic vs International Distribution</p>
            </div>
            <div className="p-2 bg-purple-50 text-purple-600 rounded-lg">
              <PieChart size={20} />
            </div>
          </div>
          
          <div className="flex flex-col items-center justify-center h-64 relative">
            {/* Simple CSS Donut Chart */}
            <div className="relative w-48 h-48 rounded-full border-[24px] border-[#105e8a] border-r-emerald-400 border-b-emerald-400 -rotate-45">
              <div className="absolute inset-0 bg-white rounded-full m-1 flex items-center justify-center rotate-45">
                <div className="text-center">
                  <span className="block text-2xl font-bold text-gray-900">12.4k</span>
                  <span className="block text-xs text-gray-500">Total</span>
                </div>
              </div>
            </div>
            
            <div className="absolute bottom-0 w-full flex justify-center gap-8">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-[#105e8a]"></div>
                <span className="text-sm font-medium text-gray-700">Domestic (65%)</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-emerald-400"></div>
                <span className="text-sm font-medium text-gray-700">International (35%)</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="p-5 border-b border-gray-200 flex items-center justify-between">
          <h3 className="font-bold text-gray-900">Recent Enrollments</h3>
          <Link href="/admin/students" className="text-sm font-medium text-[#105e8a] hover:underline flex items-center gap-1">
            View All <ChevronRight size={16} />
          </Link>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="px-6 py-3 text-xs font-bold text-gray-700">Student Name</th>
                <th className="px-6 py-3 text-xs font-bold text-gray-700">Program</th>
                <th className="px-6 py-3 text-xs font-bold text-gray-700">Term</th>
                <th className="px-6 py-3 text-xs font-bold text-gray-700">Status</th>
                <th className="px-6 py-3 text-xs font-bold text-gray-700 text-right">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              <tr className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 font-bold text-xs">
                      JW
                    </div>
                    <span className="font-bold text-gray-900 text-sm">James Wilson</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm text-gray-600">B.Sc. Data Science</td>
                <td className="px-6 py-4 text-sm text-gray-600">Fall 2024</td>
                <td className="px-6 py-4">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-yellow-50 text-yellow-700 text-xs font-bold">
                    <span className="w-1.5 h-1.5 rounded-full bg-yellow-500"></span> Pending
                  </span>
                </td>
                <td className="px-6 py-4 text-right text-sm text-gray-500">Oct 24, 2024</td>
              </tr>
              
              <tr className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 font-bold text-xs">
                      MR
                    </div>
                    <span className="font-bold text-gray-900 text-sm">Maria Rodriguez</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm text-gray-600">M.A. Psychology</td>
                <td className="px-6 py-4 text-sm text-gray-600">Fall 2024</td>
                <td className="px-6 py-4">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span> Confirmed
                  </span>
                </td>
                <td className="px-6 py-4 text-right text-sm text-gray-500">Oct 23, 2024</td>
              </tr>
              
              <tr className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 font-bold text-xs">
                      AC
                    </div>
                    <span className="font-bold text-gray-900 text-sm">Alex Chen</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm text-gray-600">B.Eng. Mechanical</td>
                <td className="px-6 py-4 text-sm text-gray-600">Spring 2025</td>
                <td className="px-6 py-4">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-blue-50 text-[#105e8a] text-xs font-bold">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#105e8a]"></span> Review
                  </span>
                </td>
                <td className="px-6 py-4 text-right text-sm text-gray-500">Oct 22, 2024</td>
              </tr>
              
              <tr className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 font-bold text-xs">
                      ST
                    </div>
                    <span className="font-bold text-gray-900 text-sm">Sam Taylor</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm text-gray-600">Ph.D. Biology</td>
                <td className="px-6 py-4 text-sm text-gray-600">Fall 2024</td>
                <td className="px-6 py-4">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span> Confirmed
                  </span>
                </td>
                <td className="px-6 py-4 text-right text-sm text-gray-500">Oct 21, 2024</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </AdminShell>
  );
}
