import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { AdminNavbar } from '../../components/AdminNavbar';
import { Equipment } from '../../types';
import { apiService } from '../../services/apiService';
import {
  Package,
  Plus,
  Search,
  Filter,
  CheckCircle2,
  XCircle,
  Building2,
  Lock,
  Globe2,
  Users2,
  Edit,
  Trash2
} from 'lucide-react';

// Render a decoded bitmap rather than exposing a file URL in the DOM.
function ImagePreview({ file }: { file: File }) {
  const canvas = React.useRef<HTMLCanvasElement>(null);
  const [failed, setFailed] = useState(false);
  React.useEffect(() => {
    let active = true;
    setFailed(false);
    const node = canvas.current;
    node?.getContext('2d')?.clearRect(0, 0, node.width, node.height);
    async function draw() {
      const bitmap = await createImageBitmap(file);
      try {
        if (!active || !canvas.current) return;
        const edge = Math.min(bitmap.width, bitmap.height);
        const context = canvas.current.getContext('2d');
        if (!context) throw new Error('Canvas unavailable');
        context.drawImage(bitmap, (bitmap.width - edge) / 2, (bitmap.height - edge) / 2,
          edge, edge, 0, 0, 192, 192);
      } finally {
        bitmap.close();
      }
    }
    draw().catch(() => { if (active) setFailed(true); });
    return () => { active = false; };
  }, [file]);
  return <>
    <canvas ref={canvas} width={192} height={192} role="img" aria-label="Preview"
      className={failed ? 'hidden' : 'w-full h-full object-cover'} />
    {failed && <span>Preview unavailable</span>}
  </>;
}

export const AdminEquipmentPage: React.FC = () => {
  const { allEquipment, addEquipment, deleteEquipment, selectedCollege, showToast } = useApp();

  const collegeEquipment = allEquipment.filter((e) => e.collegeId === selectedCollege.id);

  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('ALL');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // Form State for Adding Equipment
  const [name, setName] = useState('');
  const [tagline, setTagline] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('Electronics');
  const [condition, setCondition] = useState<'Excellent' | 'Good' | 'Fair'>('Excellent');
  const [accessPolicy, setAccessPolicy] = useState<'OPEN' | 'PARTNER_ONLY' | 'OWN_COLLEGE_ONLY'>('OPEN');
  const [rentalPrice, setRentalPrice] = useState('350');
  const [securityDeposit, setSecurityDeposit] = useState('2000');
  const [maxRentalDays, setMaxRentalDays] = useState('7');
  const [totalUnits, setTotalUnits] = useState('1');
  const [building, setBuilding] = useState('Main Engineering Block');
  const [room, setRoom] = useState('Room 101');
  const [department, setDepartment] = useState('Electrical Engineering');

  // Image upload state
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [isUploading, setIsUploading] = useState(false);

  const handleFileChange = (files: FileList | null) => {
    if (!files) return;
    const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
    const validFiles: File[] = [];

    Array.from(files).forEach((file) => {
      if (!validTypes.includes(file.type)) {
        showToast('error', 'Invalid File Format', `${file.name} is not a valid JPG, PNG, or WEBP image.`);
        return;
      }
      if (file.size > 5 * 1024 * 1024) {
        showToast('error', 'File Too Large', `${file.name} exceeds the 5MB size limit.`);
        return;
      }
      validFiles.push(file);
    });

    setSelectedFiles((prev) => [...prev, ...validFiles]);
  };

  const removeImagePreview = (index: number) => {
    setSelectedFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const filteredItems = collegeEquipment.filter((item) => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCat = categoryFilter === 'ALL' || item.category === categoryFilter;
    return matchesSearch && matchesCat;
  });

  const handleCreateEquipment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      showToast('error', 'Required Field Missing', 'Please enter an equipment title.');
      return;
    }

    setIsUploading(true);
    let uploadedUrls: string[] = [
      'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=600&q=80'
    ];

    if (selectedFiles.length > 0) {
      try {
        const uploadRes = await apiService.equipment.uploadImages(selectedFiles);
        if (uploadRes.urls && uploadRes.urls.length > 0) {
          uploadedUrls = uploadRes.urls;
        }
      } catch (err: any) {
        showToast('warning', 'Cloudinary Notice', 'Using optimized laboratory placeholder image.');
      }
    }

    const newEq: Equipment = {
      id: `eq-${Date.now()}`,
      collegeId: selectedCollege.id,
      name: name.trim(),
      tagline: tagline.trim() || 'Laboratory grade equipment',
      description: description.trim() || 'Standard university instrument for research and project work.',
      category: category,
      images: uploadedUrls,
      condition: condition,
      availability: 'AVAILABLE',
      accessPolicy: accessPolicy,
      location: selectedCollege.name,
      building: building.trim(),
      room: room.trim(),
      department: department,
      specifications: { 'Calibration Status': 'Verified' },
      rentalPrice: Number(rentalPrice) || 0,
      securityDeposit: Number(securityDeposit) || 0,
      maxRentalDays: Number(maxRentalDays) || 7,
      provider: {
        name: 'Lab Admin',
        role: 'Senior Administrator',
        department: department,
        labName: `${department} Central Lab`,
        email: `labadmin@${selectedCollege.shortName.toLowerCase()}.edu.in`,
        phone: '+91 98765 00000'
      },
      lastInspection: 'August 2026',
      createdAt: new Date().toISOString().split('T')[0],
      totalUnits: Number(totalUnits) || 1,
      availableUnits: Number(totalUnits) || 1,
      instructions: ['Present digital gate pass at lab checking counter']
    };

    // Post to backend REST API
    apiService.equipment.create(newEq).catch(() => {});

    addEquipment(newEq);
    showToast('success', 'Equipment Listed', `${newEq.name} is now active in ${selectedCollege.shortName} inventory.`);
    setIsUploading(false);
    setIsAddModalOpen(false);
    setName('');
    setDescription('');
    setSelectedFiles([]);
  };

  return (
    <div className="bg-black text-white min-h-screen pb-20">
      <AdminNavbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-neutral-800 pb-6">
          <div>
            <div className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-neutral-400 mb-1">
              INVENTORY MANAGEMENT
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-white uppercase font-heading">
              {selectedCollege.shortName} Laboratory Inventory ({collegeEquipment.length})
            </h1>
          </div>

          <button
            onClick={() => setIsAddModalOpen(true)}
            className="btn-sqsp-primary flex items-center gap-2 self-start md:self-auto"
          >
            <Plus className="w-4 h-4" />
            <span>LIST NEW EQUIPMENT</span>
          </button>
        </div>

        {/* Filter Controls */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs">
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-500" />
            <input
              type="text"
              placeholder="Search inventory..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-neutral-950 border border-neutral-800 text-white pl-10 pr-4 py-2.5 focus:outline-none focus:border-white"
            />
          </div>

          <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto">
            {['ALL', 'Electronics', '3D Prototyping', 'Embedded & IoT', 'Thermal & Optics'].map((cat) => (
              <button
                key={cat}
                onClick={() => setCategoryFilter(cat)}
                className={`px-4 py-2 text-[11px] font-bold uppercase tracking-wider transition-all whitespace-nowrap ${
                  categoryFilter === cat
                    ? 'bg-white text-black'
                    : 'bg-neutral-950 border border-neutral-800 text-neutral-400 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Equipment Table */}
        <div className="bg-neutral-950 border border-neutral-800 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs font-mono">
              <thead>
                <tr className="border-b border-neutral-800 text-neutral-500 uppercase tracking-wider bg-black">
                  <th className="py-4 px-4">Item Name</th>
                  <th className="py-4 px-4">Category</th>
                  <th className="py-4 px-4">Access Policy</th>
                  <th className="py-4 px-4">Daily Rate</th>
                  <th className="py-4 px-4">Location</th>
                  <th className="py-4 px-4">Status</th>
                  <th className="py-4 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-900">
                {filteredItems.map((item) => (
                  <tr key={item.id} className="hover:bg-neutral-900/60 transition-colors">
                    <td className="py-4 px-4 font-bold text-white max-w-xs truncate">
                      {item.name}
                    </td>
                    <td className="py-4 px-4 text-neutral-400">{item.category}</td>
                    <td className="py-4 px-4">
                      <span className="px-2.5 py-1 border border-neutral-700 bg-black text-white text-[10px] uppercase font-bold tracking-wider">
                        {item.accessPolicy || 'OPEN'}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-white font-bold font-sans">₹{item.rentalPrice} / day</td>
                    <td className="py-4 px-4 text-neutral-400">{item.building} ({item.room})</td>
                    <td className="py-4 px-4">
                      <span className="px-2 py-0.5 bg-white text-black font-bold uppercase text-[10px]">
                        {item.availability}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-right">
                      <button
                        onClick={() => {
                          if (window.confirm(`Are you sure you want to delete ${item.name} from inventory?`)) {
                            deleteEquipment(item.id);
                            showToast('info', 'Equipment Removed', `${item.name} has been deleted.`);
                          }
                        }}
                        className="px-2.5 py-1 border border-red-900/80 bg-red-950/40 text-red-400 hover:bg-red-600 hover:text-white transition-colors text-[10px] font-bold uppercase inline-flex items-center gap-1"
                        title="Delete equipment item"
                      >
                        <Trash2 className="w-3 h-3" />
                        <span>DELETE</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Add Equipment Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xs">
          <div className="bg-neutral-950 border border-neutral-800 text-white w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between border-b border-neutral-900 pb-4">
              <h2 className="text-2xl font-bold uppercase font-heading">List New Equipment ({selectedCollege.shortName})</h2>
              <button onClick={() => setIsAddModalOpen(false)} className="text-neutral-500 hover:text-white font-mono text-sm">✕ CLOSE</button>
            </div>

            <form onSubmit={handleCreateEquipment} className="space-y-4 text-xs font-mono">
              <div>
                <label className="block text-neutral-400 uppercase tracking-wider mb-1">Equipment Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Keysight 500MHz Oscilloscope"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-black border border-neutral-800 px-3 py-2 text-white focus:outline-none focus:border-white"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-neutral-400 uppercase tracking-wider mb-1">Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full bg-black border border-neutral-800 px-3 py-2 text-white"
                  >
                    <option value="Electronics">Electronics & Test</option>
                    <option value="3D Prototyping">3D & Prototyping</option>
                    <option value="Embedded & IoT">Edge AI & Embedded</option>
                    <option value="Thermal & Optics">Thermal & Optics</option>
                  </select>
                </div>

                <div>
                  <label className="block text-neutral-400 uppercase tracking-wider mb-1">Access Policy</label>
                  <select
                    value={accessPolicy}
                    onChange={(e) => setAccessPolicy(e.target.value as any)}
                    className="w-full bg-black border border-neutral-800 px-3 py-2 text-white"
                  >
                    <option value="OPEN">OPEN (All Students)</option>
                    <option value="PARTNER_ONLY">PARTNER ONLY (Partner Colleges)</option>
                    <option value="OWN_COLLEGE_ONLY">OWN COLLEGE ONLY</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-neutral-400 uppercase tracking-wider mb-1">Rental Price (₹/day)</label>
                  <input
                    type="number"
                    value={rentalPrice}
                    onChange={(e) => setRentalPrice(e.target.value)}
                    className="w-full bg-black border border-neutral-800 px-3 py-2 text-white"
                  />
                </div>
                <div>
                  <label className="block text-neutral-400 uppercase tracking-wider mb-1">Security Deposit (₹)</label>
                  <input
                    type="number"
                    value={securityDeposit}
                    onChange={(e) => setSecurityDeposit(e.target.value)}
                    className="w-full bg-black border border-neutral-800 px-3 py-2 text-white"
                  />
                </div>
                <div>
                  <label className="block text-neutral-400 uppercase tracking-wider mb-1">Max Rental Days</label>
                  <input
                    type="number"
                    value={maxRentalDays}
                    onChange={(e) => setMaxRentalDays(e.target.value)}
                    className="w-full bg-black border border-neutral-800 px-3 py-2 text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-neutral-400 uppercase tracking-wider mb-1">
                  Equipment Photos (Cloudinary Storage)
                </label>
                <div className="border-2 border-dashed border-neutral-800 bg-black p-4 text-center hover:border-white transition-colors cursor-pointer relative">
                  <input
                    type="file"
                    multiple
                    accept="image/jpeg,image/png,image/webp"
                    onChange={(e) => handleFileChange(e.target.files)}
                    className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                  />
                  <div className="text-neutral-400 space-y-1">
                    <p className="font-bold text-white uppercase text-[11px]">Click or Drag & Drop Images Here</p>
                    <p className="text-[10px] text-neutral-500">Supports JPG, PNG, WEBP (Max 5MB each)</p>
                  </div>
                </div>

                {/* Previews Grid */}
                {selectedFiles.length > 0 && (
                  <div className="grid grid-cols-4 gap-2 mt-3">
                    {selectedFiles.map((file, idx) => (
                      <div key={idx} className="relative group border border-neutral-800 bg-neutral-900 aspect-square overflow-hidden">
                        <ImagePreview file={file} />
                        <button
                          type="button"
                          onClick={() => removeImagePreview(idx)}
                          className="absolute top-1 right-1 p-1 bg-black/80 text-white rounded-full hover:bg-red-600 transition-colors"
                        >
                          ✕
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div>
                <label className="block text-neutral-400 uppercase tracking-wider mb-1">Description</label>
                <textarea
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe technical specs, usage rules, and research application..."
                  className="w-full bg-black border border-neutral-800 px-3 py-2 text-white"
                />
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-neutral-900">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-6 py-3 border border-neutral-800 text-white uppercase"
                  disabled={isUploading}
                >
                  CANCEL
                </button>
                <button
                  type="submit"
                  disabled={isUploading}
                  className="btn-sqsp-primary flex items-center gap-2"
                >
                  {isUploading ? 'UPLOADING TO CLOUDINARY...' : 'SAVE & PUBLISH ITEM'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
