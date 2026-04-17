'use client';

import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import {
  FileText,
  Download,
  Eye,
  Edit2,
  Trash2,
  Search,
  Plus,
  Calendar,
  MapPin,
  Leaf,
  X,
  Save,
} from 'lucide-react';
import { useState } from 'react';

type Report = {
  id: number;
  farmerName: string;
  farmName: string;
  location: string;
  cropType: string;
  plantingDate: string;
  estimatedYield: string;
  hectares: number;
  status: string;
  submittedDate: string;
  notes: string;
};

const initialReports: Report[] = [
  {
    id: 1,
    farmerName: 'Edrean Supremo',
    farmName: 'Eds Farm',
    location: 'Loon, Bohol',
    cropType: 'Rice',
    plantingDate: '2024-01-15',
    estimatedYield: '2.5 tons/hectare',
    hectares: 5,
    status: 'Validated',
    submittedDate: '2024-03-20',
    notes: 'Good soil quality, adequate water supply',
  },
  {
    id: 2,
    farmerName: 'Jehu Mamac',
    farmName: 'Kang Daddy Jehu nga Farm',
    location: 'Macaas, Bohol',
    cropType: 'Corn',
    plantingDate: '2024-02-10',
    estimatedYield: '1.8 tons/hectare',
    hectares: 3,
    status: 'Pending Review',
    submittedDate: '2024-03-25',
    notes: 'Requires field verification',
  },
  {
    id: 3,
    farmerName: 'Leonard Anthony Quijada',
    farmName: 'Farm ni Kawhi',
    location: 'Dauis, Bohol',
    cropType: 'Coconut',
    plantingDate: '2023-08-05',
    estimatedYield: '3.2 tons/hectare',
    hectares: 8,
    status: 'Validated',
    submittedDate: '2024-03-18',
    notes: 'Excellent growth rate observed',
  },
  {
    id: 4,
    farmerName: 'Myrhh Lomantas',
    farmName: 'Lomantas Farm',
    location: 'Balilihan, Bohol',
    cropType: 'Rice',
    plantingDate: '2024-01-20',
    estimatedYield: '2.3 tons/hectare',
    hectares: 4,
    status: 'Under Review',
    submittedDate: '2024-03-22',
    notes: 'Data verification in progress',
  },
];

const statusColors: Record<string, string> = {
  Validated: 'bg-green-100 text-green-800',
  'Pending Review': 'bg-amber-100 text-amber-800',
  'Under Review': 'bg-blue-100 text-blue-800',
};

function ViewModal({ report, onClose }: { report: Report; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="bg-card border border-border rounded-xl shadow-2xl w-full max-w-lg">
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-primary/20 flex items-center justify-center">
              <Leaf className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-foreground">{report.farmerName}</h2>
              <p className="text-sm text-muted-foreground">{report.farmName}</p>
            </div>
          </div>
          <button onClick={onClose} className="text-muted-foreground hover:text-foreground transition">
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="p-6 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Status</span>
            <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusColors[report.status] ?? 'bg-gray-100 text-gray-800'}`}>
              {report.status}
            </span>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-muted/50 rounded-lg p-3">
              <p className="text-xs text-muted-foreground mb-1">Crop Type</p>
              <p className="font-semibold text-foreground">{report.cropType}</p>
            </div>
            <div className="bg-muted/50 rounded-lg p-3">
              <p className="text-xs text-muted-foreground mb-1">Farm Size</p>
              <p className="font-semibold text-foreground">{report.hectares} hectares</p>
            </div>
            <div className="bg-muted/50 rounded-lg p-3">
              <p className="text-xs text-muted-foreground mb-1">Planting Date</p>
              <p className="font-semibold text-foreground">{report.plantingDate}</p>
            </div>
            <div className="bg-muted/50 rounded-lg p-3">
              <p className="text-xs text-muted-foreground mb-1">Submitted</p>
              <p className="font-semibold text-foreground">{report.submittedDate}</p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin className="h-4 w-4 text-primary" />
            {report.location}
          </div>
          <div className="bg-primary/10 rounded-lg p-4">
            <p className="text-xs text-muted-foreground mb-1">Estimated Yield</p>
            <p className="text-xl font-bold text-primary">{report.estimatedYield}</p>
          </div>
          {report.notes && (
            <div>
              <p className="text-xs text-muted-foreground mb-1">Notes</p>
              <p className="text-sm text-foreground italic bg-muted/50 rounded-lg p-3">{report.notes}</p>
            </div>
          )}
        </div>
        <div className="p-6 border-t border-border">
          <Button onClick={onClose} className="w-full">Close</Button>
        </div>
      </div>
    </div>
  );
}

function EditModal({ report, onClose, onSave }: { report: Report; onClose: () => void; onSave: (updated: Report) => void }) {
  const [form, setForm] = useState<Report>({ ...report });
  const set = (field: keyof Report, value: string | number) =>
    setForm((prev) => ({ ...prev, [field]: value }));

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="bg-card border border-border rounded-xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-border sticky top-0 bg-card z-10">
          <h2 className="text-lg font-bold text-foreground">Edit Report</h2>
          <button onClick={onClose} className="text-muted-foreground hover:text-foreground transition">
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="p-6 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-1">Farmer Name</label>
              <Input value={form.farmerName} onChange={(e) => set('farmerName', e.target.value)} />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-1">Farm Name</label>
              <Input value={form.farmName} onChange={(e) => set('farmName', e.target.value)} />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-foreground mb-1">Location</label>
            <Input value={form.location} onChange={(e) => set('location', e.target.value)} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-1">Crop Type</label>
              <select value={form.cropType} onChange={(e) => set('cropType', e.target.value)} className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary">
                <option>Rice</option>
                <option>Corn</option>
                <option>Coconut</option>
                <option>Sugarcane</option>
                <option>Vegetable</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-1">Hectares</label>
              <Input type="number" value={form.hectares} onChange={(e) => set('hectares', parseFloat(e.target.value))} />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-1">Planting Date</label>
              <Input type="date" value={form.plantingDate} onChange={(e) => set('plantingDate', e.target.value)} />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-1">Estimated Yield</label>
              <Input value={form.estimatedYield} onChange={(e) => set('estimatedYield', e.target.value)} />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-foreground mb-1">Status</label>
            <select value={form.status} onChange={(e) => set('status', e.target.value)} className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary">
              <option>Validated</option>
              <option>Pending Review</option>
              <option>Under Review</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-foreground mb-1">Notes</label>
            <textarea value={form.notes} onChange={(e) => set('notes', e.target.value)} rows={3} className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary" />
          </div>
        </div>
        <div className="p-6 border-t border-border flex gap-3">
          <Button variant="outline" onClick={onClose} className="flex-1">Cancel</Button>
          <Button onClick={() => onSave(form)} className="flex-1 flex items-center gap-2">
            <Save className="h-4 w-4" />
            Save Changes
          </Button>
        </div>
      </div>
    </div>
  );
}

export default function ReportsPage() {
  const [reports, setReports] = useState<Report[]>(initialReports);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');
  const [viewReport, setViewReport] = useState<Report | null>(null);
  const [editReport, setEditReport] = useState<Report | null>(null);

  const filteredReports = reports.filter((r) => {
    const matchesSearch =
      r.farmerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      r.farmName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      r.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === 'All' || r.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const handleSaveEdit = (updated: Report) => {
    setReports((prev) => prev.map((r) => (r.id === updated.id ? updated : r)));
    setEditReport(null);
  };

  const handleDelete = (id: number) => {
    if (confirm('Are you sure you want to delete this report?')) {
      setReports((prev) => prev.filter((r) => r.id !== id));
    }
  };

  const handleExport = () => {
    const headers = ['Farmer Name','Farm Name','Location','Crop Type','Hectares','Planting Date','Estimated Yield','Status','Submitted Date','Notes'];
    const rows = filteredReports.map((r) => [r.farmerName,r.farmName,r.location,r.cropType,r.hectares,r.plantingDate,r.estimatedYield,r.status,r.submittedDate,r.notes]);
    const csv = [headers, ...rows].map((row) => row.map((v) => `"${v}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'farmsight-reports.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <main className="min-h-screen bg-background">
      {viewReport && <ViewModal report={viewReport} onClose={() => setViewReport(null)} />}
      {editReport && <EditModal report={editReport} onClose={() => setEditReport(null)} onSave={handleSaveEdit} />}

      {/* Navigation */}
      <nav className="border-b border-border bg-card sticky top-0 z-10">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Leaf className="h-8 w-8 text-primary" />
              <h1 className="text-2xl font-bold text-foreground">FarmSight</h1>
            </div>
            <div className="hidden md:flex items-center gap-8">
              <a href="/" className="text-sm font-medium text-muted-foreground hover:text-primary transition">Dashboard</a>
              <a href="/reports" className="text-sm font-medium text-primary font-semibold border-b-2 border-primary pb-1">Reports</a>
              <a href="/insights" className="text-sm font-medium text-muted-foreground hover:text-primary transition">Insights</a>
              <a href="/support" className="text-sm font-medium text-muted-foreground hover:text-primary transition">Support</a>
            </div>
          </div>
        </div>
      </nav>

      {/* Page Header */}
      <section className="border-b border-border bg-gradient-to-br from-primary/10 to-transparent px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold text-foreground mb-2">Farmer Reports</h2>
            <p className="text-muted-foreground">View and manage all submitted crop reports from farmers</p>
          </div>
          <Button className="bg-primary text-primary-foreground hover:bg-primary/90 flex items-center gap-2">
            <Plus className="h-4 w-4" />
            New Report
          </Button>
        </div>
      </section>

      {/* Filters */}
      <section className="border-b border-border px-4 py-6 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col md:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
              <Input placeholder="Search by farmer name, farm, or location..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="pl-10" />
            </div>
            <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)} className="px-3 py-2 border border-border rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary min-w-[160px]">
              <option value="All">All Statuses</option>
              <option value="Validated">Validated</option>
              <option value="Pending Review">Pending Review</option>
              <option value="Under Review">Under Review</option>
            </select>
            <Button variant="outline" onClick={handleExport} className="flex items-center gap-2 whitespace-nowrap">
              <Download className="h-4 w-4" />
              Export CSV
            </Button>
          </div>
          <p className="text-sm text-muted-foreground mt-3">Showing {filteredReports.length} of {reports.length} reports</p>
        </div>
      </section>

      {/* Reports Grid */}
      <section className="px-4 py-8 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-6 md:grid-cols-2">
            {filteredReports.map((report) => (
              <Card key={report.id} className="border border-border bg-card p-6 hover:shadow-lg transition">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-primary/20 flex items-center justify-center">
                      <Leaf className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">{report.farmerName}</h3>
                      <p className="text-xs text-muted-foreground">{report.farmName}</p>
                    </div>
                  </div>
                  <span className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${statusColors[report.status] ?? 'bg-gray-100 text-gray-800'}`}>
                    {report.status}
                  </span>
                </div>
                <div className="space-y-3 mb-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-xs text-muted-foreground">Crop Type</p>
                      <p className="font-medium text-foreground">{report.cropType}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Hectares</p>
                      <p className="font-medium text-foreground">{report.hectares} ha</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <MapPin className="h-4 w-4" />{report.location}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="h-4 w-4" />Planted: {report.plantingDate}
                  </div>
                  <div className="pt-3 border-t border-border">
                    <p className="text-xs text-muted-foreground mb-1">Estimated Yield</p>
                    <p className="text-lg font-semibold text-primary">{report.estimatedYield}</p>
                  </div>
                  <p className="text-sm text-muted-foreground italic">{report.notes}</p>
                </div>
                <div className="flex gap-2 pt-4 border-t border-border">
                  <Button variant="outline" size="sm" className="flex-1 flex items-center justify-center gap-2" onClick={() => setViewReport(report)}>
                    <Eye className="h-4 w-4" />View
                  </Button>
                  <Button variant="outline" size="sm" className="flex-1 flex items-center justify-center gap-2" onClick={() => setEditReport(report)}>
                    <Edit2 className="h-4 w-4" />Edit
                  </Button>
                  <Button variant="outline" size="sm" className="flex items-center justify-center gap-2 text-red-600 hover:text-red-700 hover:border-red-300" onClick={() => handleDelete(report.id)}>
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </Card>
            ))}
          </div>
          {filteredReports.length === 0 && (
            <div className="text-center py-12">
              <FileText className="h-12 w-12 text-muted-foreground/30 mx-auto mb-4" />
              <p className="text-muted-foreground">No reports found matching your filters</p>
            </div>
          )}
        </div>
      </section>

      <footer className="border-t border-border bg-card px-4 py-8 sm:px-6 lg:px-8 mt-12">
        <div className="mx-auto max-w-7xl text-center text-sm text-muted-foreground">
          <p>&copy; 2024 FarmSight. All rights reserved.</p>
        </div>
      </footer>
    </main>
  );
}
