"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import { 
  FileText, 
  Image as ImageIcon, 
  Video, 
  Plus, 
  Search, 
  Grid, 
  List, 
  SlidersHorizontal, 
  X, 
  Check, 
  Download, 
  Trash2, 
  ArrowRight,
  Sparkles
} from "lucide-react";
import { uploadMedia, deleteMedia, updateMediaDetails } from "@/app/actions/mediaActions";

export interface MediaItem {
  id: string;
  filename: string;
  url: string;
  size: string;
  dimensions: string;
  mimeType: string;
  altText: string;
  tags: string; // comma-separated
  uploadedBy: string;
  createdAt: string;
}

export interface UsageReference {
  type: "Program" | "Event";
  title: string;
  slug: string;
}

export function MediaLibraryManager({
  assets,
  usageMap,
  canCreate,
  canUpdate,
  canDelete
}: {
  assets: MediaItem[];
  usageMap: Record<string, UsageReference[]>;
  canCreate: boolean;
  canUpdate: boolean;
  canDelete: boolean;
}) {
  const [selectedFilename, setSelectedFilename] = useState<string | null>(
    assets.length > 0 ? assets[0].filename : null
  );
  const [filterType, setFilterType] = useState<"all" | "images" | "documents" | "videos">("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [newTagInput, setNewTagInput] = useState("");

  const uploadInputRef = useRef<HTMLInputElement>(null);
  const uploadFormRef = useRef<HTMLFormElement>(null);
  const fileUploadDimensionsRef = useRef<HTMLInputElement>(null);

  // Find the selected asset object
  const selectedAsset = assets.find(a => a.filename === selectedFilename);

  // Handle filter matching
  const filteredAssets = assets.filter((asset) => {
    // 1. Filter by category
    const ext = asset.filename.split(".").pop()?.toLowerCase() || "";
    const isImage = ["jpg", "jpeg", "png", "gif", "webp", "svg"].includes(ext);
    const isVideo = ["mp4", "mov", "avi", "mkv", "quicktime"].includes(ext) || asset.mimeType.startsWith("video/");
    
    if (filterType === "images" && !isImage) return false;
    if (filterType === "videos" && !isVideo) return false;
    if (filterType === "documents" && (isImage || isVideo)) return false;

    // 2. Filter by search query
    if (searchQuery.trim().length > 0) {
      const query = searchQuery.toLowerCase();
      const visibleName = asset.filename.substring(asset.filename.indexOf("_") + 1).toLowerCase();
      const tagsMatch = asset.tags.toLowerCase().includes(query);
      const creatorMatch = asset.uploadedBy.toLowerCase().includes(query);
      
      if (!visibleName.includes(query) && !tagsMatch && !creatorMatch) {
        return false;
      }
    }

    return true;
  });

  // Trigger hidden input upload and client-side dimension extraction
  const handleUploadClick = () => {
    uploadInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.type.startsWith("image/")) {
      const img = new Image();
      img.src = URL.createObjectURL(file);
      img.onload = () => {
        if (fileUploadDimensionsRef.current) {
          fileUploadDimensionsRef.current.value = `${img.naturalWidth} x ${img.naturalHeight}`;
        }
        uploadFormRef.current?.requestSubmit();
      };
    } else {
      if (fileUploadDimensionsRef.current) {
        fileUploadDimensionsRef.current.value = "N/A";
      }
      uploadFormRef.current?.requestSubmit();
    }
  };

  const handleAddTag = (e: React.FormEvent, currentTags: string) => {
    e.preventDefault();
    if (!newTagInput.trim()) return;

    const tagList = currentTags ? currentTags.split(",") : [];
    if (!tagList.includes(newTagInput.trim())) {
      tagList.push(newTagInput.trim());
    }

    // Submit tag update programmatically via form submission
    const formData = new FormData();
    formData.append("oldFilename", selectedAsset!.filename);
    formData.append("visibleName", selectedAsset!.filename.substring(selectedAsset!.filename.indexOf("_") + 1));
    formData.append("altText", selectedAsset!.altText);
    formData.append("tags", tagList.join(","));

    updateMediaDetails(formData).then(() => {
      setNewTagInput("");
    });
  };

  const handleRemoveTag = (tagToRemove: string, currentTags: string) => {
    const tagList = currentTags.split(",").filter(t => t !== tagToRemove);
    
    const formData = new FormData();
    formData.append("oldFilename", selectedAsset!.filename);
    formData.append("visibleName", selectedAsset!.filename.substring(selectedAsset!.filename.indexOf("_") + 1));
    formData.append("altText", selectedAsset!.altText);
    formData.append("tags", tagList.join(","));

    updateMediaDetails(formData);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-6">
      
      {/* LEFT COLUMN: Library Controls and Cards */}
      <div className="space-y-6">
        
        {/* Controls Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white border border-gray-200 rounded-xl p-4 shadow-sm">
          {/* Filter Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto">
            {(["all", "images", "documents", "videos"] as const).map((type) => (
              <button
                key={type}
                onClick={() => setFilterType(type)}
                className={`h-9 px-4 rounded text-xs font-bold transition-all whitespace-nowrap capitalize ${
                  filterType === type 
                    ? "bg-[#105e8a] text-white shadow-sm" 
                    : "bg-gray-50 border border-gray-200 text-gray-600 hover:bg-gray-100"
                }`}
              >
                {type === "all" ? "All Assets" : type}
              </button>
            ))}
          </div>

          {/* View togglers & red upload button */}
          <div className="flex items-center gap-3 shrink-0">
            {/* View Mode icons */}
            <div className="border border-gray-200 rounded p-0.5 flex bg-gray-50">
              <button 
                onClick={() => setViewMode("grid")}
                className={`p-1.5 rounded transition-colors ${viewMode === "grid" ? "bg-white text-[#105e8a] shadow-sm" : "text-gray-400 hover:text-gray-600"}`}
              >
                <Grid size={16} />
              </button>
              <button 
                onClick={() => setViewMode("list")}
                className={`p-1.5 rounded transition-colors ${viewMode === "list" ? "bg-white text-[#105e8a] shadow-sm" : "text-gray-400 hover:text-gray-600"}`}
              >
                <List size={16} />
              </button>
            </div>

            {/* Hidden upload form */}
            {canCreate && (
              <form action={uploadMedia} ref={uploadFormRef} className="hidden">
                <input 
                  type="file" 
                  name="file" 
                  ref={uploadInputRef} 
                  onChange={handleFileChange}
                  accept="image/*,application/pdf,video/*"
                />
                <input type="hidden" name="dimensions" ref={fileUploadDimensionsRef} />
              </form>
            )}

            {/* Upload Button */}
            {canCreate && (
              <button
                onClick={handleUploadClick}
                className="h-10 px-5 bg-[#ef4444] hover:bg-[#dc2626] text-white rounded text-xs font-bold flex items-center gap-1.5 shadow-sm transition-colors"
              >
                <Plus size={16} /> Upload Media
              </button>
            )}
          </div>
        </div>

        {/* Search & Filter Bar */}
        <div className="flex gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="Filter by name, tag, or uploader..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-11 border border-gray-200 rounded-xl pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-[#105e8a]/20 bg-white"
            />
          </div>
          <button className="h-11 px-5 border border-gray-250 rounded-xl text-xs font-bold text-gray-600 hover:bg-gray-50 flex items-center gap-2 bg-white shrink-0">
            <SlidersHorizontal size={14} /> Advanced Filter
          </button>
        </div>

        {/* Assets List / Grid */}
        {filteredAssets.length === 0 ? (
          <div className="bg-white rounded-xl border border-gray-200 p-16 text-center shadow-sm flex flex-col items-center justify-center">
            <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mb-4 text-gray-400 border border-gray-100">
              <ImageIcon size={24} />
            </div>
            <h3 className="text-base font-bold text-gray-900 mb-1">No matching assets</h3>
            <p className="text-xs text-gray-500 max-w-sm">No files in your library match the current search criteria or category filter.</p>
          </div>
        ) : viewMode === "grid" ? (
          <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
            
            {/* Loop files */}
            {filteredAssets.map((asset) => {
              const ext = asset.filename.split(".").pop()?.toLowerCase() || "";
              const isImage = ["jpg", "jpeg", "png", "gif", "webp", "svg"].includes(ext);
              const isVideo = ["mp4", "mov", "avi", "mkv", "quicktime"].includes(ext) || asset.mimeType.startsWith("video/");
              const isSelected = selectedFilename === asset.filename;

              const cleanVisibleName = asset.filename.substring(asset.filename.indexOf("_") + 1);

              return (
                <div 
                  key={asset.id} 
                  onClick={() => setSelectedFilename(asset.filename)}
                  className={`bg-white border rounded-xl overflow-hidden shadow-sm flex flex-col group hover:shadow-md transition-all cursor-pointer relative ${
                    isSelected ? "border-[#105e8a] ring-2 ring-[#105e8a]/10" : "border-gray-200"
                  }`}
                >
                  {/* Select checkmark top left */}
                  <div className={`absolute top-2.5 left-2.5 z-10 w-5 h-5 rounded flex items-center justify-center transition-all ${
                    isSelected ? "bg-[#ef4444] text-white shadow-sm scale-110" : "bg-white/95 border border-gray-300 opacity-0 group-hover:opacity-100"
                  }`}>
                    {isSelected && <Check size={12} strokeWidth={3} />}
                  </div>

                  {/* Card Thumbnail */}
                  <div className="aspect-square bg-gray-50 flex items-center justify-center border-b border-gray-100 overflow-hidden relative">
                    {isImage ? (
                      <img 
                        src={asset.url} 
                        alt={asset.altText || cleanVisibleName} 
                        className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
                      />
                    ) : isVideo ? (
                      <div className="w-full h-full flex flex-col items-center justify-center bg-indigo-50 text-indigo-600 gap-1">
                        <Video size={40} strokeWidth={1.5} />
                        <span className="text-[10px] uppercase font-bold tracking-wider opacity-85">Video</span>
                      </div>
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center bg-emerald-50 text-emerald-600 gap-1">
                        <FileText size={40} strokeWidth={1.5} />
                        <span className="text-[10px] uppercase font-bold tracking-wider opacity-85">{ext || "DOC"}</span>
                      </div>
                    )}
                  </div>
                  
                  {/* Card Details */}
                  <div className="p-3.5 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="font-bold text-xs text-gray-800 truncate" title={cleanVisibleName}>
                        {cleanVisibleName}
                      </div>
                      <div className="text-[10px] text-gray-400 font-semibold mt-0.5 uppercase tracking-wider">{asset.size} · {ext}</div>
                    </div>
                  </div>
                </div>
              );
            })}

            {/* Dotted "Add More" Trigger Card */}
            {canCreate && (
              <div 
                onClick={handleUploadClick}
                className="bg-gray-50/50 border-2 border-dashed border-gray-300 rounded-xl aspect-square flex flex-col items-center justify-center text-center p-4 hover:border-[#105e8a] hover:bg-blue-50/10 cursor-pointer transition-all group"
              >
                <div className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center text-gray-500 group-hover:text-[#105e8a] group-hover:scale-110 transition-transform mb-2">
                  <Plus size={20} />
                </div>
                <span className="text-xs font-bold text-gray-700">Add More</span>
              </div>
            )}
          </div>
        ) : (
          /* List View Mode */
          <div className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm divide-y divide-gray-100">
            {filteredAssets.map((asset) => {
              const ext = asset.filename.split(".").pop()?.toLowerCase() || "";
              const isImage = ["jpg", "jpeg", "png", "gif", "webp", "svg"].includes(ext);
              const isVideo = ["mp4", "mov", "avi", "mkv", "quicktime"].includes(ext) || asset.mimeType.startsWith("video/");
              const isSelected = selectedFilename === asset.filename;

              const cleanVisibleName = asset.filename.substring(asset.filename.indexOf("_") + 1);

              return (
                <div 
                  key={asset.id}
                  onClick={() => setSelectedFilename(asset.filename)}
                  className={`p-3.5 flex items-center justify-between cursor-pointer transition-colors ${
                    isSelected ? "bg-blue-50/30" : "hover:bg-gray-50"
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className={`w-5 h-5 rounded flex items-center justify-center shrink-0 border transition-all ${
                      isSelected ? "bg-[#ef4444] text-white border-transparent" : "border-gray-300 bg-white"
                    }`}>
                      {isSelected && <Check size={12} strokeWidth={3} />}
                    </div>

                    <div className="w-12 h-12 bg-gray-50 border border-gray-200 rounded overflow-hidden flex items-center justify-center shrink-0">
                      {isImage ? (
                        <img src={asset.url} className="object-cover w-full h-full" />
                      ) : isVideo ? (
                        <Video size={20} className="text-indigo-500" />
                      ) : (
                        <FileText size={20} className="text-emerald-500" />
                      )}
                    </div>

                    <div className="min-w-0">
                      <div className="font-bold text-sm text-gray-900 truncate" title={cleanVisibleName}>{cleanVisibleName}</div>
                      <div className="text-xs text-gray-400 font-semibold">{asset.size} · {asset.dimensions} · uploaded by {asset.uploadedBy}</div>
                    </div>
                  </div>

                  <span className="text-[10px] uppercase font-bold tracking-wider text-gray-500 bg-gray-100 px-2 py-0.5 border rounded shrink-0">
                    {ext}
                  </span>
                </div>
              );
            })}
          </div>
        )}

        {/* Quota storage indicator panel */}
        <div className="bg-[#f8fafc] border border-gray-200 rounded-xl p-5 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-3 flex-1">
            <div className="flex items-center justify-between text-xs font-semibold">
              <span className="text-gray-500 uppercase tracking-wider">Total Storage</span>
              <span className="text-gray-900 font-bold">142.3 GB / 500 GB</span>
            </div>
            
            {/* Storage slider bar */}
            <div className="h-2 w-full bg-gray-200 rounded-full overflow-hidden">
              <div className="h-full bg-[#105e8a] rounded-full" style={{ width: "28.4%" }}></div>
            </div>

            <div className="grid grid-cols-3 gap-2 pt-1 text-center">
              <div>
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Asset Count</p>
                <p className="text-sm font-extrabold text-gray-900">1,245 Files</p>
              </div>
              <div className="border-x border-gray-200">
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Pending Tags</p>
                <p className="text-sm font-extrabold text-red-600">12 Action Required</p>
              </div>
              <div>
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Trash Clean</p>
                <p className="text-sm font-extrabold text-gray-900">0 Bytes</p>
              </div>
            </div>
          </div>

          <button className="h-10 px-5 border border-gray-200 rounded text-xs font-bold text-[#105e8a] bg-white hover:bg-gray-50 transition-colors shadow-sm shrink-0">
            Manage Quota
          </button>
        </div>

      </div>

      {/* RIGHT COLUMN: Selected Asset Details Panel */}
      <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden flex flex-col self-start w-full lg:sticky lg:top-[80px] lg:h-[calc(100vh-140px)] h-auto">
        {selectedAsset ? (
          <>
            {/* Sidebar header */}
            <div className="p-4 border-b border-gray-200 bg-gray-50 flex items-center justify-between">
              <h3 className="font-bold text-sm text-gray-900">Asset Details</h3>
              <button 
                onClick={() => setSelectedFilename(null)} 
                className="p-1 hover:bg-gray-200 rounded text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X size={16} />
              </button>
            </div>

            {/* Sidebar content */}
            <div className="flex-1 overflow-y-auto p-5 space-y-6">
              
              {/* Asset Preview Frame */}
              <div className="border border-gray-200 rounded-lg p-2 bg-gray-50 flex items-center justify-center overflow-hidden h-40">
                {selectedAsset.mimeType.startsWith("image/") ? (
                  <img 
                    src={selectedAsset.url} 
                    alt={selectedAsset.altText} 
                    className="max-h-full max-w-full object-contain rounded"
                  />
                ) : selectedAsset.mimeType.startsWith("video/") ? (
                  <Video size={48} className="text-indigo-500" />
                ) : (
                  <FileText size={48} className="text-emerald-500" />
                )}
              </div>

              {/* Server Action forms for editable items */}
              <form action={updateMediaDetails} className="space-y-4">
                <input type="hidden" name="oldFilename" value={selectedAsset.filename} />
                <input type="hidden" name="tags" value={selectedAsset.tags} />

                {/* File Name */}
                <div>
                  <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1.5">File Name</label>
                  <div className="relative">
                    <input 
                      type="text" 
                      name="visibleName"
                      required
                      defaultValue={selectedAsset.filename.substring(selectedAsset.filename.indexOf("_") + 1)}
                      className="w-full h-10 border border-gray-200 rounded pl-3 pr-9 text-xs focus:outline-none focus:ring-1 focus:ring-[#105e8a]"
                    />
                    <button
                      type="submit"
                      className="absolute right-1 top-1 w-8 h-8 rounded hover:bg-gray-100 flex items-center justify-center text-emerald-600"
                      title="Rename file"
                    >
                      <Check size={14} strokeWidth={2.5} />
                    </button>
                  </div>
                </div>

                {/* Alt Text */}
                <div>
                  <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1.5">Alt Text (Accessibility)</label>
                  <textarea 
                    name="altText"
                    rows={2}
                    placeholder="Describe this image for screen readers..."
                    defaultValue={selectedAsset.altText || ""}
                    className="w-full border border-gray-200 rounded p-2.5 text-xs focus:outline-none focus:ring-1 focus:ring-[#105e8a]"
                  />
                  <div className="flex justify-end mt-1.5">
                    {canUpdate && (
                      <button
                        type="submit"
                        className="h-7 px-3 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded text-[10px] font-bold flex items-center gap-1 transition-colors"
                      >
                        Save Metadata
                      </button>
                    )}
                  </div>
                </div>
              </form>

              {/* Statistics Grid */}
              <div className="grid grid-cols-2 gap-4 border-t border-gray-100 pt-4">
                <div>
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Size</p>
                  <p className="text-xs font-semibold text-gray-800">{selectedAsset.size}</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Dimensions</p>
                  <p className="text-xs font-semibold text-gray-800">{selectedAsset.dimensions || "N/A"}</p>
                </div>
                <div className="col-span-2">
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Uploaded By</p>
                  <p className="text-xs font-semibold text-gray-800">
                    {selectedAsset.uploadedBy} <span className="text-[10px] text-gray-400">on {new Date(selectedAsset.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}</span>
                  </p>
                </div>
              </div>

              {/* Tags Section */}
              <div className="border-t border-gray-100 pt-4 space-y-2">
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Tags</p>
                <div className="flex flex-wrap gap-1.5">
                  {selectedAsset.tags ? selectedAsset.tags.split(",").map((tag) => (
                    <span 
                      key={tag}
                      className="inline-flex items-center gap-1 bg-gray-150 border border-gray-200 rounded px-2.5 py-1 text-[10px] font-bold text-gray-700 bg-gray-100"
                    >
                      {tag}
                      {canUpdate && (
                        <button 
                          onClick={() => handleRemoveTag(tag, selectedAsset.tags)}
                          className="w-3.5 h-3.5 rounded-full hover:bg-gray-200 flex items-center justify-center text-gray-400 hover:text-gray-600"
                        >
                          <X size={10} />
                        </button>
                      )}
                    </span>
                  )) : (
                    <span className="text-xs text-gray-400 italic">No tags associated</span>
                  )}
                </div>

                {/* Add Tag Form */}
                {canUpdate && (
                  <form onSubmit={(e) => handleAddTag(e, selectedAsset.tags)} className="flex gap-2 pt-1.5">
                    <input 
                      type="text" 
                      placeholder="New tag..."
                      value={newTagInput}
                      onChange={(e) => setNewTagInput(e.target.value)}
                      className="h-8 border border-gray-200 rounded px-2 flex-1 text-xs focus:outline-none focus:ring-1 focus:ring-[#105e8a]"
                    />
                    <button 
                      type="submit" 
                      className="h-8 px-3 border border-gray-200 rounded text-xs font-bold text-[#105e8a] hover:bg-gray-50 flex items-center justify-center shrink-0"
                    >
                      + Add Tag
                    </button>
                  </form>
                )}
              </div>

              {/* Usage Tracker */}
              <div className="border-t border-gray-100 pt-4 space-y-3">
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Usage Tracker</p>
                
                {usageMap[selectedAsset.filename]?.length > 0 ? (
                  <div className="space-y-2">
                    {usageMap[selectedAsset.filename].map((ref, idx) => (
                      <div key={idx} className="flex items-center justify-between text-xs font-semibold text-gray-700 bg-blue-50/20 border border-gray-100 rounded p-2">
                        <span>{ref.type}: <span className="text-[#105e8a]">{ref.title}</span></span>
                        <Link 
                          href={ref.type === "Program" ? `/admin/programs` : `/admin/events`}
                          className="p-1 rounded text-gray-400 hover:text-gray-900 transition-colors"
                        >
                          <ArrowRight size={14} />
                        </Link>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-gray-400 italic">This asset is not currently referenced in any program details or event banners.</p>
                )}
              </div>

            </div>

            {/* Sidebar actions footer */}
            <div className="p-4 border-t border-gray-200 bg-gray-50 grid grid-cols-2 gap-3 shrink-0">
              <a 
                href={selectedAsset.url} 
                download={selectedAsset.filename.substring(selectedAsset.filename.indexOf("_") + 1)}
                className="h-10 border border-gray-300 rounded text-xs font-bold text-gray-700 bg-white hover:bg-gray-50 transition-colors flex items-center justify-center gap-1.5 shadow-sm"
              >
                <Download size={14} /> Download
              </a>

              {canDelete ? (
                <form 
                  action={deleteMedia}
                  onSubmit={(e) => {
                    if (!confirm(`Are you sure you want to delete file "${selectedAsset.filename.substring(selectedAsset.filename.indexOf("_") + 1)}" permanently? This cannot be undone.`)) {
                      e.preventDefault();
                    }
                  }}
                >
                  <input type="hidden" name="filename" value={selectedAsset.filename} />
                  <button 
                    type="submit"
                    className="h-10 w-full bg-[#ef4444] hover:bg-[#dc2626] text-white rounded text-xs font-bold transition-colors flex items-center justify-center gap-1.5 shadow-sm"
                  >
                    <Trash2 size={14} /> Delete Asset
                  </button>
                </form>
              ) : (
                <div />
              )}
            </div>
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-center p-6 text-gray-400">
            <ImageIcon size={32} className="mb-2" />
            <p className="text-xs">Select an asset from the library to view detailed metadata and configurations.</p>
          </div>
        )}
      </div>

    </div>
  );
}
