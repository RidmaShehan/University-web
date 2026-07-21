"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { 
  Bold, 
  Italic, 
  Link as LinkIcon, 
  Calendar, 
  Trash2, 
  Plus, 
  Search, 
  Globe, 
  Clock, 
  ArrowLeft, 
  Check, 
  Eye, 
  Sparkles,
  UserCheck,
  X
} from "lucide-react";
import { createProgram, updateProgram } from "@/app/actions/programActions";

export interface ProgramData {
  id?: string;
  title: string;
  slug: string;
  departmentId: string;
  level: string;
  duration: string;
  durationUnit: string;
  mode: string;
  intake: string;
  summary: string;
  description: string;
  internalId: string;
  tuitionFee: string;
  intakeDates: string; // comma-separated
  scholarshipBadge: boolean;
  primaryLanguage: string;
  metaTitle: string;
  metaDescription: string;
  carouselImages: string; // comma-separated
  facultyIds: string; // comma-separated
  applicationDeadlines: string;
  status: string;
}

export interface DepartmentItem {
  id: string;
  name: string;
}

export interface FacultyItem {
  id: string;
  name: string;
  role: string;
  avatar: string;
  email: string;
}

export interface MediaItem {
  id: string;
  filename: string;
  url: string;
}

export function ProgramForm({
  initialData,
  departments,
  facultyList,
  mediaList
}: {
  initialData?: ProgramData;
  departments: DepartmentItem[];
  facultyList: FacultyItem[];
  mediaList: MediaItem[];
}) {
  const isEdit = !!initialData?.id;

  // State Declarations
  const [title, setTitle] = useState(initialData?.title || "");
  const [slug, setSlug] = useState(initialData?.slug || "");
  const [isSlugManuallyEdited, setIsSlugManuallyEdited] = useState(false);
  const [level, setLevel] = useState(initialData?.level || "Postgraduate (Master's)");
  const [summary, setSummary] = useState(initialData?.summary || "");
  const [description, setDescription] = useState(initialData?.description || "");
  const [internalId, setInternalId] = useState(initialData?.internalId || "");
  const [duration, setDuration] = useState(initialData?.duration || "18");
  const [durationUnit, setDurationUnit] = useState(initialData?.durationUnit || "Months");
  const [tuitionFee, setTuitionFee] = useState(initialData?.tuitionFee || "45,000");
  const [primaryLanguage, setPrimaryLanguage] = useState(initialData?.primaryLanguage || "English (Academic)");
  const [scholarshipBadge, setScholarshipBadge] = useState(initialData?.scholarshipBadge || false);
  const [status, setStatus] = useState(initialData?.status || "DRAFT");
  
  // SEO States
  const [metaTitle, setMetaTitle] = useState(initialData?.metaTitle || "");
  const [metaDescription, setMetaDescription] = useState(initialData?.metaDescription || "");

  // Intake Dates State
  const [intakeDates, setIntakeDates] = useState<string[]>(
    initialData?.intakeDates ? initialData.intakeDates.split(",") : ["2024-09-15", "2025-01-20"]
  );

  // Carousel Media State
  const [carouselImages, setCarouselImages] = useState<string[]>(
    initialData?.carouselImages ? initialData.carouselImages.split(",").filter(Boolean) : []
  );
  const [showMediaModal, setShowMediaModal] = useState(false);

  // Faculty state
  const [assignedFacultyIds, setAssignedFacultyIds] = useState<string[]>(
    initialData?.facultyIds ? initialData.facultyIds.split(",").filter(Boolean) : []
  );
  const [facultySearch, setFacultySearch] = useState("");
  const [showFacultyDropdown, setShowFacultyDropdown] = useState(false);

  // Auto-generate slug and meta title based on Program Title
  useEffect(() => {
    if (!isEdit && !isSlugManuallyEdited) {
      const generatedSlug = title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "");
      setSlug(generatedSlug);
    }
  }, [title, isSlugManuallyEdited, isEdit]);

  // Intake helpers
  const addIntakeDate = () => {
    setIntakeDates([...intakeDates, ""]);
  };

  const updateIntakeDate = (index: number, val: string) => {
    const next = [...intakeDates];
    next[index] = val;
    setIntakeDates(next);
  };

  const removeIntakeDate = (index: number) => {
    setIntakeDates(intakeDates.filter((_, idx) => idx !== index));
  };

  // Media picker helpers
  const toggleMediaSelection = (filename: string) => {
    if (carouselImages.includes(filename)) {
      setCarouselImages(carouselImages.filter(f => f !== filename));
    } else {
      setCarouselImages([...carouselImages, filename]);
    }
  };

  // Faculty helpers
  const handleAssignFaculty = (id: string) => {
    if (!assignedFacultyIds.includes(id)) {
      setAssignedFacultyIds([...assignedFacultyIds, id]);
    }
    setFacultySearch("");
    setShowFacultyDropdown(false);
  };

  const handleUnassignFaculty = (id: string) => {
    setAssignedFacultyIds(assignedFacultyIds.filter(fId => fId !== id));
  };

  const filteredFaculty = facultyList.filter(f => 
    !assignedFacultyIds.includes(f.id) &&
    (f.name.toLowerCase().includes(facultySearch.toLowerCase()) || 
     f.role.toLowerCase().includes(facultySearch.toLowerCase()))
  );

  return (
    <form action={isEdit ? updateProgram : createProgram} className="space-y-6">
      {/* Hidden serialization fields */}
      {isEdit && <input type="hidden" name="id" value={initialData?.id} />}
      <input type="hidden" name="status" value={status} />
      <input type="hidden" name="intakeDates" value={intakeDates.filter(Boolean).join(",")} />
      <input type="hidden" name="carouselImages" value={carouselImages.join(",")} />
      <input type="hidden" name="facultyIds" value={assignedFacultyIds.join(",")} />

      {/* Main Form Layout split */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-6 items-start">
        
        {/* LEFT COLUMN: Editor Panels */}
        <div className="space-y-6">
          
          {/* Section 1: General Info Card */}
          <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
            <div className="p-5 border-b border-gray-200 bg-gray-50">
              <h2 className="text-sm font-bold text-gray-900">General Information</h2>
              <p className="text-xs text-gray-500 mt-0.5">Set the primary identity and structure of the program.</p>
            </div>
            
            <div className="p-5 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-gray-600 uppercase tracking-wider mb-2">Program Title</label>
                  <input 
                    type="text" 
                    name="title"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g. M.S. in Computer Science & Artificial Intelligence"
                    className="w-full h-10 border border-gray-200 rounded px-3 text-xs focus:outline-none focus:ring-1 focus:ring-[#105e8a]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-600 uppercase tracking-wider mb-2">Internal ID / Code</label>
                  <input 
                    type="text" 
                    name="internalId"
                    value={internalId}
                    onChange={(e) => setInternalId(e.target.value)}
                    placeholder="e.g. CSAI-MASTER"
                    className="w-full h-10 border border-gray-200 rounded px-3 text-xs focus:outline-none focus:ring-1 focus:ring-[#105e8a]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-600 uppercase tracking-wider mb-2">URL Slug</label>
                <div className="flex h-10 border border-gray-200 rounded overflow-hidden">
                  <span className="bg-gray-50 border-r border-gray-200 px-3 flex items-center text-[10px] font-semibold text-gray-400">
                    tshe-campus.edu/programs/
                  </span>
                  <input 
                    type="text" 
                    name="slug"
                    required
                    value={slug}
                    onChange={(e) => {
                      setSlug(e.target.value);
                      setIsSlugManuallyEdited(true);
                    }}
                    className="flex-1 px-3 text-xs font-mono focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-600 uppercase tracking-wider mb-2">Department</label>
                  <select 
                    name="departmentId"
                    required
                    defaultValue={initialData?.departmentId}
                    className="w-full h-10 border border-gray-200 rounded px-3 text-xs bg-white focus:outline-none"
                  >
                    {departments.map((d) => (
                      <option key={d.id} value={d.id}>{d.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-600 uppercase tracking-wider mb-2">Degree Level</label>
                  <select 
                    name="level"
                    value={level}
                    onChange={(e) => setLevel(e.target.value)}
                    className="w-full h-10 border border-gray-200 rounded px-3 text-xs bg-white focus:outline-none"
                  >
                    <option value="Undergraduate (Bachelor's)">Undergraduate (Bachelor's)</option>
                    <option value="Postgraduate (Master's)">Postgraduate (Master's)</option>
                    <option value="Doctoral (Ph.D.)">Doctoral (Ph.D.)</option>
                    <option value="Executive Education">Executive Education</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-600 uppercase tracking-wider mb-2">Short Summary (Featured Text)</label>
                <textarea 
                  name="summary"
                  required
                  rows={2}
                  maxLength={160}
                  value={summary}
                  onChange={(e) => setSummary(e.target.value)}
                  placeholder="Provide a search-friendly featured description..."
                  className="w-full border border-gray-200 rounded p-3 text-xs focus:outline-none focus:ring-1 focus:ring-[#105e8a]"
                />
                <div className="flex justify-end text-[10px] text-gray-400 font-semibold mt-1">
                  {summary.length} / 160 CHARACTERS
                </div>
              </div>
            </div>
          </div>

          {/* Section 2: Program Narrative (Full Text with mock rich editor) */}
          <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
            <div className="p-5 border-b border-gray-200 bg-gray-50">
              <h2 className="text-sm font-bold text-gray-900">Program Narrative</h2>
              <p className="text-xs text-gray-500 mt-0.5">Detailed content shown on the main program page.</p>
            </div>
            
            <div className="p-5 space-y-4">
              <div>
                <div className="flex items-center justify-between border border-b-0 border-gray-200 rounded-t bg-gray-50 px-3 py-2 text-gray-400">
                  <div className="flex items-center gap-2">
                    <button type="button" className="p-1 hover:text-gray-900"><Bold size={14} /></button>
                    <button type="button" className="p-1 hover:text-gray-900"><Italic size={14} /></button>
                    <button type="button" className="p-1 hover:text-gray-900"><LinkIcon size={14} /></button>
                  </div>
                  <span className="text-[10px] uppercase font-bold tracking-wider">HTML View</span>
                </div>
                <textarea 
                  name="description"
                  rows={6}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="<h3>Program Overview</h3><p>Describe course pathways, curriculum highlights and key outcomes.</p>"
                  className="w-full border border-gray-200 rounded-b p-3 text-xs font-mono focus:outline-none focus:ring-1 focus:ring-[#105e8a]"
                />
              </div>
            </div>
          </div>

          {/* Section 3: Academic Details & Logistics */}
          <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
            <div className="p-5 border-b border-gray-200 bg-gray-50">
              <h2 className="text-sm font-bold text-gray-900">Academic Details & Logistics</h2>
              <p className="text-xs text-gray-500 mt-0.5">Configure scheduling, duration, and financial requirements.</p>
            </div>

            <div className="p-5 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                
                {/* Duration */}
                <div>
                  <label className="block text-xs font-bold text-gray-600 uppercase tracking-wider mb-2">Duration</label>
                  <div className="flex border border-gray-200 rounded overflow-hidden">
                    <input 
                      type="text" 
                      name="duration"
                      required
                      value={duration}
                      onChange={(e) => setDuration(e.target.value)}
                      className="w-20 px-3 text-xs border-r border-gray-200 focus:outline-none"
                    />
                    <select
                      name="durationUnit"
                      value={durationUnit}
                      onChange={(e) => setDurationUnit(e.target.value)}
                      className="flex-1 bg-white px-3 text-xs focus:outline-none cursor-pointer"
                    >
                      <option value="Months">Months</option>
                      <option value="Years">Years</option>
                      <option value="Semesters">Semesters</option>
                    </select>
                  </div>
                </div>

                {/* Tuition Fee */}
                <div>
                  <label className="block text-xs font-bold text-gray-600 uppercase tracking-wider mb-2">Tuition Fees (Total)</label>
                  <div className="flex border border-gray-200 rounded overflow-hidden">
                    <span className="bg-gray-50 border-r border-gray-200 px-3 flex items-center text-[10px] font-bold text-gray-500">
                      USD $
                    </span>
                    <input 
                      type="text" 
                      name="tuitionFee"
                      value={tuitionFee}
                      onChange={(e) => setTuitionFee(e.target.value)}
                      className="flex-1 px-3 text-xs focus:outline-none"
                    />
                  </div>
                  <p className="text-[10px] text-gray-400 mt-1 font-semibold">Tuition inclusive of all lab fees and digital resources.</p>
                </div>
              </div>

              {/* Start Dates & Deadline */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 border-t border-gray-100 pt-5">
                
                {/* Upcoming Intakes list */}
                <div>
                  <label className="block text-xs font-bold text-gray-600 uppercase tracking-wider mb-2">Start Dates (Upcoming Intakes)</label>
                  <div className="space-y-2">
                    {intakeDates.map((date, index) => (
                      <div key={index} className="flex gap-2 items-center">
                        <div className="relative flex-1">
                          <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={14} />
                          <input 
                            type="date"
                            value={date}
                            onChange={(e) => updateIntakeDate(index, e.target.value)}
                            className="w-full h-9 border border-gray-200 rounded pl-9 pr-3 text-xs focus:outline-none"
                          />
                        </div>
                        <button
                          type="button"
                          onClick={() => removeIntakeDate(index)}
                          className="p-2 border border-gray-200 rounded text-gray-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    ))}
                    
                    <button
                      type="button"
                      onClick={addIntakeDate}
                      className="w-full h-9 border border-dashed border-gray-300 rounded text-xs font-bold text-gray-500 hover:border-[#105e8a] hover:text-[#105e8a] flex items-center justify-center gap-1 transition-colors"
                    >
                      <Plus size={14} /> Add Intake Date
                    </button>
                  </div>
                </div>

                {/* Deadlines */}
                <div>
                  <label className="block text-xs font-bold text-gray-600 uppercase tracking-wider mb-2">Application Deadline</label>
                  <div className="relative">
                    <input 
                      type="date" 
                      name="applicationDeadlines"
                      defaultValue={initialData?.applicationDeadlines || "2024-08-01"}
                      className="w-full h-9 border border-gray-200 rounded px-3 text-xs focus:outline-none"
                    />
                  </div>
                  
                  {/* Scholarship badging info block */}
                  <div className="mt-4 bg-sky-50/50 border border-sky-100 rounded-lg p-3.5 space-y-2">
                    <h4 className="text-xs font-bold text-sky-900 flex items-center gap-1.5">
                      Scholarships Available
                    </h4>
                    <p className="text-[10px] text-sky-700 leading-normal">
                      Enable the 'Scholarship Portal' link for this program in the site footer.
                    </p>
                    <label className="flex items-center gap-2 cursor-pointer pt-1">
                      <input 
                        type="checkbox"
                        name="scholarshipBadge"
                        checked={scholarshipBadge}
                        onChange={(e) => setScholarshipBadge(e.target.checked)}
                        className="rounded border-gray-300 text-[#105e8a] focus:ring-[#105e8a]/20"
                      />
                      <span className="text-[10px] font-bold text-gray-700">Show Scholarship Badge</span>
                    </label>
                  </div>
                </div>
              </div>

              {/* Primary instruction language */}
              <div className="border-t border-gray-100 pt-5">
                <label className="block text-xs font-bold text-gray-600 uppercase tracking-wider mb-2">Primary Instruction Language</label>
                <select
                  name="primaryLanguage"
                  value={primaryLanguage}
                  onChange={(e) => setPrimaryLanguage(e.target.value)}
                  className="w-full sm:w-64 h-10 border border-gray-200 rounded px-3 text-xs bg-white focus:outline-none"
                >
                  <option value="English (Academic)">English (Academic)</option>
                  <option value="Spanish (Bilingual)">Spanish (Bilingual)</option>
                  <option value="French (Bilingual)">French (Bilingual)</option>
                </select>
              </div>
            </div>
          </div>

          {/* Section 4: Visual Assets Picker */}
          <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
            <div className="p-5 border-b border-gray-200 bg-gray-50">
              <h2 className="text-sm font-bold text-gray-900">Visual Assets</h2>
              <p className="text-xs text-gray-500 mt-0.5">Manage high-resolution images and videos for the program carousel.</p>
            </div>

            <div className="p-5">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {carouselImages.map((filename) => {
                  const url = `/uploads/${filename}`;
                  return (
                    <div key={filename} className="relative aspect-video bg-gray-50 border border-gray-200 rounded overflow-hidden group">
                      <img src={url} className="object-cover w-full h-full" alt="" />
                      <button
                        type="button"
                        onClick={() => toggleMediaSelection(filename)}
                        className="absolute top-1 right-1 p-1 bg-black/50 hover:bg-black/80 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                        title="Remove visual asset"
                      >
                        <X size={10} />
                      </button>
                    </div>
                  );
                })}

                <button
                  type="button"
                  onClick={() => setShowMediaModal(true)}
                  className="border-2 border-dashed border-gray-300 rounded aspect-video flex flex-col items-center justify-center text-center p-3 hover:border-[#105e8a] hover:bg-blue-50/10 cursor-pointer transition-all"
                >
                  <Plus size={16} className="text-gray-400 mb-1" />
                  <span className="text-[10px] font-bold text-gray-500">ADD MEDIA</span>
                </button>
              </div>
            </div>
          </div>

          {/* Section 5: Faculty & Advisors Assignment */}
          <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
            <div className="p-5 border-b border-gray-200 bg-gray-50">
              <h2 className="text-sm font-bold text-gray-900">Faculty & Advisors</h2>
              <p className="text-xs text-gray-500 mt-0.5">Assign core instructors to be showcased on this program's page.</p>
            </div>

            <div className="p-5 space-y-4">
              {/* Search Bar */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                <input 
                  type="text" 
                  placeholder="Search faculty by name or research area..."
                  value={facultySearch}
                  onFocus={() => setShowFacultyDropdown(true)}
                  onChange={(e) => {
                    setFacultySearch(e.target.value);
                    setShowFacultyDropdown(true);
                  }}
                  className="w-full h-10 border border-gray-200 rounded pl-9 pr-4 text-xs focus:outline-none"
                />
                
                {/* Faculty Autocomplete Dropdown */}
                {showFacultyDropdown && (
                  <div className="absolute left-0 right-0 mt-1.5 bg-white border border-gray-200 rounded-lg shadow-lg max-h-52 overflow-y-auto z-10 divide-y divide-gray-100">
                    <div className="p-2 bg-gray-50 flex items-center justify-between text-[10px] font-bold text-gray-500 uppercase tracking-wider">
                      <span>Available Instructors</span>
                      <button 
                        type="button" 
                        onClick={() => setShowFacultyDropdown(false)}
                        className="text-gray-400 hover:text-gray-650"
                      >
                        Close
                      </button>
                    </div>
                    {filteredFaculty.length === 0 ? (
                      <p className="p-4 text-xs text-gray-400 italic">No matching instructors found.</p>
                    ) : (
                      filteredFaculty.map(f => (
                        <div 
                          key={f.id} 
                          onClick={() => handleAssignFaculty(f.id)}
                          className="p-2.5 flex items-center justify-between cursor-pointer hover:bg-blue-50/20"
                        >
                          <div className="flex items-center gap-2">
                            <img src={f.avatar} className="w-8 h-8 rounded-full object-cover border border-gray-100" alt="" />
                            <div>
                              <p className="text-xs font-bold text-gray-900">{f.name}</p>
                              <p className="text-[10px] text-gray-400 font-semibold">{f.role}</p>
                            </div>
                          </div>
                          <Plus size={14} className="text-gray-400" />
                        </div>
                      ))
                    )}
                  </div>
                )}
              </div>

              {/* Assigned List */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                {assignedFacultyIds.map(fId => {
                  const faculty = facultyList.find(f => f.id === fId);
                  if (!faculty) return null;
                  return (
                    <div key={faculty.id} className="border border-gray-200 rounded-lg p-3 bg-gray-50/30 flex items-center justify-between relative group hover:border-[#105e8a]/40 transition-colors">
                      <div className="flex items-center gap-2.5">
                        <img src={faculty.avatar} className="w-9 h-9 rounded-full object-cover border border-gray-200" alt="" />
                        <div>
                          <p className="text-xs font-bold text-gray-900">{faculty.name}</p>
                          <p className="text-[10px] text-gray-400 font-semibold">{faculty.role}</p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleUnassignFaculty(faculty.id)}
                        className="p-1 text-gray-400 hover:text-red-600 rounded hover:bg-red-50 opacity-0 group-hover:opacity-100 transition-opacity"
                        title="Unassign Faculty member"
                      >
                        <X size={14} />
                      </button>
                    </div>
                  );
                })}
              </div>

              <div className="pt-2">
                <Link href="/admin/users" className="text-xs font-bold text-[#105e8a] hover:underline flex items-center gap-1.5">
                  <UserCheck size={14} /> Browse Full Faculty Directory
                </Link>
              </div>
            </div>
          </div>

        </div>

        {/* RIGHT COLUMN: Settings Sidebar Panel */}
        <div className="space-y-6 lg:sticky lg:top-[80px]">
          
          {/* Card A: Status & Visibility */}
          <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-5 space-y-4">
            <h3 className="text-xs font-extrabold text-gray-500 uppercase tracking-wider">Status & Visibility</h3>
            
            <div className="flex items-center justify-between text-xs border-y border-gray-100 py-3">
              <span className="font-semibold text-gray-500">Status</span>
              <span className={`inline-block px-2.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                status === "PUBLISHED" 
                  ? "bg-emerald-50 text-emerald-700 border border-emerald-200" 
                  : "bg-amber-50 text-amber-700 border border-amber-200"
              }`}>
                {status}
              </span>
            </div>

            <div className="space-y-2.5">
              <button 
                type="submit" 
                onClick={() => setStatus("PUBLISHED")}
                className="w-full h-11 bg-[#ef4444] hover:bg-[#dc2626] text-white rounded text-xs font-bold flex items-center justify-center gap-1.5 transition-colors shadow-sm"
              >
                Publish Now
              </button>

              <div className="grid grid-cols-2 gap-2.5">
                <button 
                  type="submit"
                  onClick={() => setStatus("DRAFT")}
                  className="h-10 border border-gray-250 rounded text-[10px] font-bold text-gray-700 hover:bg-gray-50 bg-white transition-colors"
                >
                  Save Draft
                </button>
                <button 
                  type="button" 
                  onClick={() => setStatus("PUBLISHED")}
                  className="h-10 border border-gray-250 rounded text-[10px] font-bold text-gray-700 hover:bg-gray-50 bg-white transition-colors"
                >
                  Schedule
                </button>
              </div>
            </div>
          </div>

          {/* Card B: SEO Settings & Snippet Previews */}
          <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-5 space-y-4">
            <h3 className="text-xs font-extrabold text-gray-500 uppercase tracking-wider">SEO Settings</h3>
            
            {/* Search Engine Preview Box */}
            <div className="border border-gray-200 rounded bg-gray-50/50 p-3 space-y-1">
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2">Search Engine Preview</p>
              <h4 className="text-xs font-bold text-blue-700 hover:underline truncate">
                {metaTitle || `${title || "New Program"} | TSHE Campus`}
              </h4>
              <p className="text-[10px] text-emerald-700 font-semibold truncate leading-tight">
                tshe-campus.edu › programs › {slug || "slug-url"}
              </p>
              <p className="text-[10px] text-gray-500 leading-normal line-clamp-2">
                {metaDescription || summary || "Configure your meta tags to provide search engine optimizations."}
              </p>
            </div>

            {/* Inputs */}
            <div>
              <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1.5">Meta Title</label>
              <input 
                type="text" 
                name="metaTitle"
                value={metaTitle}
                onChange={(e) => setMetaTitle(e.target.value)}
                placeholder="Google Search title tag"
                className="w-full h-9 border border-gray-200 rounded px-2.5 text-xs focus:outline-none focus:ring-1 focus:ring-[#105e8a]"
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1.5">Meta Description</label>
              <textarea 
                name="metaDescription"
                rows={3}
                value={metaDescription}
                onChange={(e) => setMetaDescription(e.target.value)}
                placeholder="Google Search snippet snippet text"
                className="w-full border border-gray-200 rounded p-2.5 text-xs focus:outline-none focus:ring-1 focus:ring-[#105e8a]"
              />
            </div>
          </div>

        </div>

      </div>

      {/* MEDIA MODAL POPUP SELECTOR */}
      {showMediaModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-2xl border border-gray-200 max-w-2xl w-full flex flex-col max-h-[500px]">
            <div className="p-4 border-b border-gray-200 bg-gray-50 flex items-center justify-between">
              <h3 className="font-bold text-sm text-gray-900">Select Media Assets</h3>
              <button 
                type="button"
                onClick={() => setShowMediaModal(false)}
                className="p-1 hover:bg-gray-200 rounded text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X size={16} />
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-4">
              {mediaList.length === 0 ? (
                <div className="text-center p-8">
                  <p className="text-xs text-gray-500 italic">No media items in library. Visit the Media Library to upload some files first!</p>
                </div>
              ) : (
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                  {mediaList.map((media) => {
                    const isSelected = carouselImages.includes(media.filename);
                    return (
                      <div 
                        key={media.id}
                        onClick={() => toggleMediaSelection(media.filename)}
                        className={`border rounded-lg overflow-hidden aspect-video relative cursor-pointer group transition-all ${
                          isSelected ? "border-[#105e8a] ring-2 ring-[#105e8a]/20 scale-105" : "border-gray-200 hover:border-gray-400"
                        }`}
                      >
                        <img src={media.url} className="object-cover w-full h-full" alt="" />
                        {isSelected && (
                          <div className="absolute top-1 right-1 w-5 h-5 rounded-full bg-[#105e8a] text-white flex items-center justify-center">
                            <Check size={10} strokeWidth={3} />
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="p-4 border-t border-gray-200 bg-gray-50 flex justify-end">
              <button
                type="button"
                onClick={() => setShowMediaModal(false)}
                className="h-10 px-5 bg-[#105e8a] text-white font-bold rounded text-xs hover:bg-[#004e7c] transition-colors"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </form>
  );
}
