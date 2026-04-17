'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
  BarChart, Bar, LineChart, Line, AreaChart, Area,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  ResponsiveContainer, PieChart, Pie, Cell,
} from 'recharts';
import {
  ShieldCheck, Users, FileText, MapPin, TrendingUp,
  AlertTriangle, CheckCircle, Clock, Search, Download,
  ChevronRight, ArrowLeft, LayoutDashboard, UserCheck,
  ClipboardList, Sprout, Settings, Bell, LogOut,
  Globe, Package, DollarSign, Activity, Eye, XCircle,
  BarChart3, Filter, RefreshCw, ChevronDown, Send,
  BookOpen, Award, Megaphone,
} from 'lucide-react';

// ─── DATA ────────────────────────────────────────────────────────────────────

const regionalData = [
  { region: 'Bohol', farmers: 3240, reports: 512, yieldAvg: 4.2, budget: 82 },
  { region: 'Cebu', farmers: 4180, reports: 693, yieldAvg: 3.9, budget: 74 },
  { region: 'Leyte', farmers: 2890, reports: 421, yieldAvg: 4.5, budget: 91 },
  { region: 'Samar', farmers: 1950, reports: 287, yieldAvg: 3.7, budget: 65 },
  { region: 'Negros', farmers: 3610, reports: 548, yieldAvg: 4.1, budget: 78 },
];

const monthlySubmissions = [
  { month: 'Jan', validated: 320, pending: 45, rejected: 12 },
  { month: 'Feb', validated: 298, pending: 52, rejected: 8 },
  { month: 'Mar', validated: 415, pending: 38, rejected: 15 },
  { month: 'Apr', validated: 487, pending: 61, rejected: 9 },
  { month: 'May', validated: 463, pending: 44, rejected: 11 },
  { month: 'Jun', validated: 521, pending: 57, rejected: 7 },
];

const cropDistribution = [
  { name: 'Rice', value: 38 },
  { name: 'Corn', value: 24 },
  { name: 'Coconut', value: 19 },
  { name: 'Sugarcane', value: 11 },
  { name: 'Vegetables', value: 8 },
];

const yieldTrendData = [
  { month: 'Jan', actual: 4.1, target: 4.5 },
  { month: 'Feb', actual: 3.9, target: 4.5 },
  { month: 'Mar', actual: 4.3, target: 4.5 },
  { month: 'Apr', actual: 4.6, target: 4.5 },
  { month: 'May', actual: 4.4, target: 4.5 },
  { month: 'Jun', actual: 4.8, target: 4.5 },
];

const budgetUtilization = [
  { program: 'Seed Subsidy', allocated: 8500000, used: 6970000 },
  { program: 'Fertilizer Aid', allocated: 6200000, used: 5580000 },
  { program: 'Irrigation', allocated: 12000000, used: 9840000 },
  { program: 'Training', allocated: 3400000, used: 2380000 },
  { program: 'Equipment', allocated: 9800000, used: 7448000 },
];

const pendingReports = [
  { id: 'RPT-2024-0891', farmer: 'Edrean Supremo', farm: "Ed's Farm", region: 'Bohol', crop: 'Rice', hectares: 2.5, submitted: '2024-04-10', priority: 'High' },
  { id: 'RPT-2024-0892', farmer: 'Leonard Quijada', farm: 'Farm ni Kawhi', region: 'Cebu', crop: 'Coconut', hectares: 5.0, submitted: '2024-04-11', priority: 'Medium' },
  { id: 'RPT-2024-0893', farmer: 'Myrhh Lomantas', farm: 'Petra Crops', region: 'Bohol', crop: 'Rice', hectares: 1.8, submitted: '2024-04-12', priority: 'Low' },
  { id: 'RPT-2024-0894', farmer: 'Carlo Batang', farm: 'Batang Agri', region: 'Leyte', crop: 'Corn', hectares: 3.1, submitted: '2024-04-12', priority: 'High' },
  { id: 'RPT-2024-0895', farmer: 'VJ Anunciado', farm: 'Green Valley', region: 'Negros', crop: 'Sugarcane', hectares: 7.2, submitted: '2024-04-13', priority: 'Medium' },
];

const farmerRegistry = [
  { id: 'F-0041', name: 'Edrean Supremo', region: 'Bohol', crops: 'Rice, Corn', status: 'Active', reports: 14, lastReport: '2024-04-10' },
  { id: 'F-0042', name: 'Jehu Mamac', region: 'Bohol', crops: 'Corn', status: 'Active', reports: 9, lastReport: '2024-04-08' },
  { id: 'F-0043', name: 'Leonard Quijada', region: 'Cebu', crops: 'Coconut', status: 'Active', reports: 11, lastReport: '2024-04-11' },
  { id: 'F-0044', name: 'Myrhh Lomantas', region: 'Bohol', crops: 'Rice', status: 'Inactive', reports: 6, lastReport: '2024-03-20' },
  { id: 'F-0045', name: 'Carlo Batang', region: 'Leyte', crops: 'Corn, Vegetables', status: 'Active', reports: 18, lastReport: '2024-04-12' },
  { id: 'F-0046', name: 'VJ Anunciado', region: 'Negros', crops: 'Sugarcane', status: 'Active', reports: 7, lastReport: '2024-04-13' },
];

const programs = [
  { name: 'Masaganang Harvest Program', status: 'Active', beneficiaries: 4200, budget: '₱8.5M', progress: 82, deadline: 'Dec 2024' },
  { name: 'Climate-Smart Agriculture', status: 'Active', beneficiaries: 3100, budget: '₱6.2M', progress: 67, deadline: 'Jun 2025' },
  { name: 'Farmer Upskilling Initiative', status: 'Active', beneficiaries: 1850, budget: '₱3.4M', progress: 45, deadline: 'Mar 2025' },
  { name: 'Irrigation Infrastructure', status: 'Planning', beneficiaries: 2900, budget: '₱12M', progress: 18, deadline: 'Dec 2025' },
  { name: 'Organic Farming Transition', status: 'Active', beneficiaries: 980, budget: '₱2.1M', progress: 59, deadline: 'Sep 2024' },
];

const alerts = [
  { type: 'warning', message: 'Typhoon risk advisory: Leyte & Samar — notify registered farmers', time: '2 hours ago' },
  { type: 'info', message: '61 new farmer registrations pending approval this week', time: '5 hours ago' },
  { type: 'danger', message: 'Budget utilization for Training program below 70% threshold', time: '1 day ago' },
  { type: 'success', message: 'Q1 2024 yield targets met in Leyte region (+6.7%)', time: '2 days ago' },
];

const COLORS = ['#3b82f6', '#06b6d4', '#8b5cf6', '#f59e0b', '#10b981'];

// ─── COMPONENT ───────────────────────────────────────────────────────────────

type AdminTab = 'overview' | 'farmers' | 'reports' | 'programs' | 'analytics';

export default function AdminDashboard() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [searchQuery, setSearchQuery] = useState('');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const navItems: { id: AdminTab; label: string; icon: React.ElementType; badge?: number }[] = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'farmers', label: 'Farmer Registry', icon: UserCheck, badge: 61 },
    { id: 'reports', label: 'Report Validation', icon: ClipboardList, badge: pendingReports.length },
    { id: 'programs', label: 'Programs', icon: Sprout },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
  ];

  const filteredFarmers = farmerRegistry.filter(
    (f) =>
      f.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      f.region.toLowerCase().includes(searchQuery.toLowerCase()) ||
      f.crops.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Top Bar */}
      <header className="sticky top-0 z-50 bg-blue-900 text-white border-b border-blue-800 flex items-center justify-between px-4 h-14">
        <div className="flex items-center gap-3">
          <button
            onClick={() => router.push('/')}
            className="flex items-center gap-1.5 text-blue-200 hover:text-white transition-colors text-sm mr-2"
          >
            <ArrowLeft className="w-4 h-4" />
            Home
          </button>
          <div className="w-px h-5 bg-blue-700" />
          <ShieldCheck className="w-6 h-6 text-blue-300" />
          <span className="font-bold text-white text-lg">FarmSight</span>
          <span className="bg-blue-700 text-blue-200 text-xs px-2 py-0.5 rounded-full font-medium">DA Admin</span>
        </div>
        <div className="flex items-center gap-3">
          <button className="relative p-2 text-blue-300 hover:text-white transition-colors">
            <Bell className="w-5 h-5" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-400 rounded-full" />
          </button>
          <div className="flex items-center gap-2 pl-3 border-l border-blue-700">
            <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-sm font-bold">DA</div>
            <div className="hidden md:block">
              <p className="text-sm font-medium leading-none">Admin Officer</p>
              <p className="text-xs text-blue-300">Region VII</p>
            </div>
          </div>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <aside className={`${sidebarCollapsed ? 'w-16' : 'w-60'} transition-all duration-300 bg-white border-r border-slate-200 flex flex-col shrink-0`}>
          <div className="p-3 border-b border-slate-100 flex justify-end">
            <button
              onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
              className="p-1.5 rounded-md text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
            >
              <ChevronRight className={`w-4 h-4 transition-transform ${sidebarCollapsed ? '' : 'rotate-180'}`} />
            </button>
          </div>

          <nav className="flex-1 p-3 space-y-1">
            {navItems.map(({ id, label, icon: Icon, badge }) => (
              <button
                key={id}
                onClick={() => setActiveTab(id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                  activeTab === id
                    ? 'bg-blue-50 text-blue-700 border border-blue-100'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                <Icon className={`w-4.5 h-4.5 shrink-0 ${activeTab === id ? 'text-blue-600' : ''}`} />
                {!sidebarCollapsed && (
                  <>
                    <span className="flex-1 text-left">{label}</span>
                    {badge && (
                      <span className="bg-blue-100 text-blue-700 text-xs px-1.5 py-0.5 rounded-full font-semibold">
                        {badge}
                      </span>
                    )}
                  </>
                )}
              </button>
            ))}
          </nav>

          <div className="p-3 border-t border-slate-100">
            <button className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-slate-500 hover:bg-slate-50 hover:text-slate-700 transition-colors`}>
              <Settings className="w-4.5 h-4.5 shrink-0" />
              {!sidebarCollapsed && <span>Settings</span>}
            </button>
            <button
              onClick={() => router.push('/')}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-slate-500 hover:bg-red-50 hover:text-red-600 transition-colors"
            >
              <LogOut className="w-4.5 h-4.5 shrink-0" />
              {!sidebarCollapsed && <span>Sign Out</span>}
            </button>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto p-6">

          {/* ── OVERVIEW ─────────────────────────────────────────────── */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold text-slate-800">Regional Overview</h2>
                <p className="text-slate-500 text-sm">Department of Agriculture — Region VII Dashboard</p>
              </div>

              {/* Alerts */}
              <div className="space-y-2">
                {alerts.map((alert, i) => (
                  <div
                    key={i}
                    className={`flex items-start gap-3 p-3 rounded-lg border text-sm ${
                      alert.type === 'warning' ? 'bg-amber-50 border-amber-200 text-amber-800' :
                      alert.type === 'danger' ? 'bg-red-50 border-red-200 text-red-800' :
                      alert.type === 'success' ? 'bg-green-50 border-green-200 text-green-800' :
                      'bg-blue-50 border-blue-200 text-blue-800'
                    }`}
                  >
                    {alert.type === 'warning' ? <AlertTriangle className="w-4 h-4 mt-0.5 shrink-0" /> :
                     alert.type === 'danger' ? <XCircle className="w-4 h-4 mt-0.5 shrink-0" /> :
                     alert.type === 'success' ? <CheckCircle className="w-4 h-4 mt-0.5 shrink-0" /> :
                     <Activity className="w-4 h-4 mt-0.5 shrink-0" />}
                    <div className="flex-1">
                      <span>{alert.message}</span>
                    </div>
                    <span className="text-xs opacity-60 shrink-0">{alert.time}</span>
                  </div>
                ))}
              </div>

              {/* KPI Cards */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { label: 'Registered Farmers', value: '15,870', sub: '+61 pending approval', icon: Users, color: 'blue' },
                  { label: 'Reports This Month', value: '521', sub: '57 pending validation', icon: FileText, color: 'indigo' },
                  { label: 'Avg Regional Yield', value: '4.08 t/ha', sub: '+0.3 vs last quarter', icon: TrendingUp, color: 'emerald' },
                  { label: 'Active Programs', value: '4', sub: '1 in planning', icon: Sprout, color: 'violet' },
                ].map(({ label, value, sub, icon: Icon, color }) => (
                  <Card key={label} className="p-5 border border-slate-200 bg-white">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 bg-${color}-100`}>
                      <Icon className={`w-5 h-5 text-${color}-600`} />
                    </div>
                    <p className="text-2xl font-bold text-slate-800">{value}</p>
                    <p className="text-sm font-medium text-slate-600">{label}</p>
                    <p className="text-xs text-slate-400 mt-1">{sub}</p>
                  </Card>
                ))}
              </div>

              {/* Regional Table */}
              <Card className="p-5 border border-slate-200 bg-white">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-slate-800">Regional Breakdown</h3>
                  <button className="flex items-center gap-1.5 text-sm text-blue-600 hover:text-blue-700">
                    <Download className="w-4 h-4" /> Export
                  </button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-slate-100">
                        <th className="text-left py-2 px-3 text-slate-500 font-medium">Region</th>
                        <th className="text-right py-2 px-3 text-slate-500 font-medium">Farmers</th>
                        <th className="text-right py-2 px-3 text-slate-500 font-medium">Reports</th>
                        <th className="text-right py-2 px-3 text-slate-500 font-medium">Avg Yield</th>
                        <th className="text-right py-2 px-3 text-slate-500 font-medium">Budget Used</th>
                      </tr>
                    </thead>
                    <tbody>
                      {regionalData.map((row) => (
                        <tr key={row.region} className="border-b border-slate-50 hover:bg-slate-50 transition-colors">
                          <td className="py-3 px-3 font-medium text-slate-700 flex items-center gap-2">
                            <MapPin className="w-3.5 h-3.5 text-blue-400" /> {row.region}
                          </td>
                          <td className="py-3 px-3 text-right text-slate-600">{row.farmers.toLocaleString()}</td>
                          <td className="py-3 px-3 text-right text-slate-600">{row.reports}</td>
                          <td className="py-3 px-3 text-right text-slate-600">{row.yieldAvg} t/ha</td>
                          <td className="py-3 px-3 text-right">
                            <div className="flex items-center justify-end gap-2">
                              <div className="w-16 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                                <div
                                  className={`h-full rounded-full ${row.budget >= 80 ? 'bg-emerald-500' : row.budget >= 65 ? 'bg-amber-500' : 'bg-red-500'}`}
                                  style={{ width: `${row.budget}%` }}
                                />
                              </div>
                              <span className="text-slate-600 text-xs w-8">{row.budget}%</span>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Card>

              {/* Charts Row */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                <Card className="p-5 border border-slate-200 bg-white">
                  <h3 className="font-semibold text-slate-800 mb-4">Monthly Report Status</h3>
                  <ResponsiveContainer width="100%" height={250}>
                    <BarChart data={monthlySubmissions}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                      <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                      <YAxis tick={{ fontSize: 12 }} />
                      <Tooltip />
                      <Legend />
                      <Bar dataKey="validated" fill="#3b82f6" radius={[3, 3, 0, 0]} name="Validated" />
                      <Bar dataKey="pending" fill="#f59e0b" radius={[3, 3, 0, 0]} name="Pending" />
                      <Bar dataKey="rejected" fill="#ef4444" radius={[3, 3, 0, 0]} name="Rejected" />
                    </BarChart>
                  </ResponsiveContainer>
                </Card>

                <Card className="p-5 border border-slate-200 bg-white">
                  <h3 className="font-semibold text-slate-800 mb-4">Crop Distribution (Region)</h3>
                  <ResponsiveContainer width="100%" height={250}>
                    <PieChart>
                      <Pie data={cropDistribution} cx="50%" cy="50%" outerRadius={90} dataKey="value" label={({ name, value }) => `${name} ${value}%`}>
                        {cropDistribution.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </Card>
              </div>
            </div>
          )}

          {/* ── FARMER REGISTRY ──────────────────────────────────────── */}
          {activeTab === 'farmers' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold text-slate-800">Farmer Registry</h2>
                  <p className="text-slate-500 text-sm">Manage and monitor all registered farmers in your region</p>
                </div>
                <Button className="bg-blue-600 hover:bg-blue-700 text-white gap-2">
                  <Users className="w-4 h-4" /> Add Farmer
                </Button>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4">
                {[
                  { label: 'Total Registered', value: '15,870', icon: Users },
                  { label: 'Active Farmers', value: '14,203', icon: CheckCircle },
                  { label: 'Pending Approval', value: '61', icon: Clock },
                ].map(({ label, value, icon: Icon }) => (
                  <Card key={label} className="p-4 border border-slate-200 bg-white flex items-center gap-4">
                    <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-xl font-bold text-slate-800">{value}</p>
                      <p className="text-xs text-slate-500">{label}</p>
                    </div>
                  </Card>
                ))}
              </div>

              {/* Search & Filters */}
              <div className="flex gap-3">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <Input
                    placeholder="Search by name, region, or crop..."
                    className="pl-9 bg-white border-slate-200"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                <button className="flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-md bg-white text-sm text-slate-600 hover:bg-slate-50">
                  <Filter className="w-4 h-4" /> Filter
                </button>
                <button className="flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-md bg-white text-sm text-slate-600 hover:bg-slate-50">
                  <Download className="w-4 h-4" /> Export
                </button>
              </div>

              {/* Table */}
              <Card className="border border-slate-200 bg-white overflow-hidden">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 border-b border-slate-200">
                    <tr>
                      <th className="text-left py-3 px-4 text-slate-500 font-medium">Farmer ID</th>
                      <th className="text-left py-3 px-4 text-slate-500 font-medium">Name</th>
                      <th className="text-left py-3 px-4 text-slate-500 font-medium">Region</th>
                      <th className="text-left py-3 px-4 text-slate-500 font-medium">Crops</th>
                      <th className="text-left py-3 px-4 text-slate-500 font-medium">Reports</th>
                      <th className="text-left py-3 px-4 text-slate-500 font-medium">Last Report</th>
                      <th className="text-left py-3 px-4 text-slate-500 font-medium">Status</th>
                      <th className="text-left py-3 px-4 text-slate-500 font-medium">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredFarmers.map((farmer) => (
                      <tr key={farmer.id} className="border-b border-slate-50 hover:bg-slate-50 transition-colors">
                        <td className="py-3 px-4 text-blue-600 font-mono text-xs">{farmer.id}</td>
                        <td className="py-3 px-4 font-medium text-slate-700">{farmer.name}</td>
                        <td className="py-3 px-4 text-slate-600">
                          <span className="flex items-center gap-1">
                            <MapPin className="w-3 h-3 text-slate-400" /> {farmer.region}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-slate-600">{farmer.crops}</td>
                        <td className="py-3 px-4 text-slate-600">{farmer.reports}</td>
                        <td className="py-3 px-4 text-slate-500 text-xs">{farmer.lastReport}</td>
                        <td className="py-3 px-4">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                            farmer.status === 'Active'
                              ? 'bg-emerald-100 text-emerald-700'
                              : 'bg-slate-100 text-slate-500'
                          }`}>
                            {farmer.status}
                          </span>
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-2">
                            <button className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded transition-colors">
                              <Eye className="w-3.5 h-3.5" />
                            </button>
                            <button className="p-1.5 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 rounded transition-colors">
                              <Send className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </Card>
            </div>
          )}

          {/* ── REPORT VALIDATION ────────────────────────────────────── */}
          {activeTab === 'reports' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold text-slate-800">Report Validation Queue</h2>
                <p className="text-slate-500 text-sm">Review, validate, or reject farmer-submitted crop reports</p>
              </div>

              {/* Status summary */}
              <div className="grid grid-cols-3 gap-4">
                {[
                  { label: 'Pending Review', value: pendingReports.length, icon: Clock, color: 'amber' },
                  { label: 'Validated This Month', value: 521, icon: CheckCircle, color: 'emerald' },
                  { label: 'Rejected This Month', value: 7, icon: XCircle, color: 'red' },
                ].map(({ label, value, icon: Icon, color }) => (
                  <Card key={label} className="p-4 border border-slate-200 bg-white flex items-center gap-4">
                    <div className={`w-10 h-10 bg-${color}-50 rounded-xl flex items-center justify-center shrink-0`}>
                      <Icon className={`w-5 h-5 text-${color}-600`} />
                    </div>
                    <div>
                      <p className="text-xl font-bold text-slate-800">{value}</p>
                      <p className="text-xs text-slate-500">{label}</p>
                    </div>
                  </Card>
                ))}
              </div>

              {/* Pending Reports */}
              <div className="space-y-3">
                {pendingReports.map((report) => (
                  <Card key={report.id} className="p-5 border border-slate-200 bg-white">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <span className="font-mono text-xs text-blue-600 bg-blue-50 px-2 py-0.5 rounded">{report.id}</span>
                          <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                            report.priority === 'High' ? 'bg-red-100 text-red-700' :
                            report.priority === 'Medium' ? 'bg-amber-100 text-amber-700' :
                            'bg-slate-100 text-slate-600'
                          }`}>
                            {report.priority} Priority
                          </span>
                          <span className="text-xs text-slate-400">Submitted {report.submitted}</span>
                        </div>
                        <p className="font-semibold text-slate-800">{report.farmer}</p>
                        <p className="text-sm text-slate-500">{report.farm}</p>
                        <div className="flex items-center gap-4 mt-2 text-xs text-slate-500">
                          <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{report.region}</span>
                          <span className="flex items-center gap-1"><Sprout className="w-3 h-3" />{report.crop}</span>
                          <span className="flex items-center gap-1"><Globe className="w-3 h-3" />{report.hectares} hectares</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <Button variant="outline" size="sm" className="gap-1.5 text-slate-600 border-slate-200">
                          <Eye className="w-3.5 h-3.5" /> View
                        </Button>
                        <Button size="sm" className="gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white">
                          <CheckCircle className="w-3.5 h-3.5" /> Validate
                        </Button>
                        <Button size="sm" variant="outline" className="gap-1.5 text-red-600 border-red-200 hover:bg-red-50">
                          <XCircle className="w-3.5 h-3.5" /> Reject
                        </Button>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {/* ── PROGRAMS ─────────────────────────────────────────────── */}
          {activeTab === 'programs' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold text-slate-800">Agricultural Programs</h2>
                  <p className="text-slate-500 text-sm">Manage DA programs, subsidies, and farmer benefits</p>
                </div>
                <Button className="bg-blue-600 hover:bg-blue-700 text-white gap-2">
                  <Megaphone className="w-4 h-4" /> New Program
                </Button>
              </div>

              {/* Budget Utilization Chart */}
              <Card className="p-5 border border-slate-200 bg-white">
                <h3 className="font-semibold text-slate-800 mb-4">Budget Utilization by Program</h3>
                <ResponsiveContainer width="100%" height={260}>
                  <BarChart data={budgetUtilization} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" horizontal={false} />
                    <XAxis type="number" tickFormatter={(v) => `₱${(v / 1000000).toFixed(1)}M`} tick={{ fontSize: 11 }} />
                    <YAxis type="category" dataKey="program" width={130} tick={{ fontSize: 11 }} />
                    <Tooltip formatter={(v: number) => `₱${v.toLocaleString()}`} />
                    <Legend />
                    <Bar dataKey="allocated" fill="#e2e8f0" name="Allocated" radius={[0, 3, 3, 0]} />
                    <Bar dataKey="used" fill="#3b82f6" name="Utilized" radius={[0, 3, 3, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </Card>

              {/* Program Cards */}
              <div className="space-y-4">
                {programs.map((prog) => (
                  <Card key={prog.name} className="p-5 border border-slate-200 bg-white">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="font-semibold text-slate-800">{prog.name}</h4>
                          <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                            prog.status === 'Active' ? 'bg-emerald-100 text-emerald-700' : 'bg-blue-100 text-blue-700'
                          }`}>
                            {prog.status}
                          </span>
                        </div>
                        <div className="flex gap-4 text-xs text-slate-500">
                          <span className="flex items-center gap-1"><Users className="w-3 h-3" />{prog.beneficiaries.toLocaleString()} beneficiaries</span>
                          <span className="flex items-center gap-1"><DollarSign className="w-3 h-3" />{prog.budget}</span>
                          <span className="flex items-center gap-1"><Clock className="w-3 h-3" />Deadline: {prog.deadline}</span>
                        </div>
                      </div>
                      <div className="flex gap-2 shrink-0">
                        <button className="p-1.5 text-slate-400 hover:text-blue-600 rounded transition-colors">
                          <Eye className="w-4 h-4" />
                        </button>
                        <button className="p-1.5 text-slate-400 hover:text-slate-600 rounded transition-colors">
                          <Settings className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-xs text-slate-500 mb-1">
                        <span>Progress</span>
                        <span>{prog.progress}%</span>
                      </div>
                      <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all ${
                            prog.progress >= 75 ? 'bg-emerald-500' : prog.progress >= 50 ? 'bg-blue-500' : 'bg-amber-500'
                          }`}
                          style={{ width: `${prog.progress}%` }}
                        />
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {/* ── ANALYTICS ────────────────────────────────────────────── */}
          {activeTab === 'analytics' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold text-slate-800">Regional Analytics</h2>
                  <p className="text-slate-500 text-sm">Data-driven insights across all regions</p>
                </div>
                <div className="flex gap-2">
                  <button className="flex items-center gap-1.5 px-3 py-2 border border-slate-200 rounded-md bg-white text-sm text-slate-600 hover:bg-slate-50">
                    <RefreshCw className="w-3.5 h-3.5" /> Refresh
                  </button>
                  <button className="flex items-center gap-1.5 px-3 py-2 border border-slate-200 rounded-md bg-white text-sm text-slate-600 hover:bg-slate-50">
                    <Download className="w-3.5 h-3.5" /> Export Report
                  </button>
                </div>
              </div>

              {/* Yield Trend vs Target */}
              <Card className="p-5 border border-slate-200 bg-white">
                <h3 className="font-semibold text-slate-800 mb-1">Yield Trend vs Target (t/ha)</h3>
                <p className="text-xs text-slate-400 mb-4">Regional average across all crop types</p>
                <ResponsiveContainer width="100%" height={280}>
                  <AreaChart data={yieldTrendData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                    <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                    <YAxis domain={[3.5, 5.5]} tick={{ fontSize: 12 }} />
                    <Tooltip />
                    <Legend />
                    <Area type="monotone" dataKey="target" stroke="#94a3b8" strokeDasharray="5 5" fill="transparent" name="Target" />
                    <Area type="monotone" dataKey="actual" stroke="#3b82f6" fill="#dbeafe" name="Actual Yield" strokeWidth={2} />
                  </AreaChart>
                </ResponsiveContainer>
              </Card>

              {/* Two charts side by side */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                <Card className="p-5 border border-slate-200 bg-white">
                  <h3 className="font-semibold text-slate-800 mb-4">Farmer Count by Region</h3>
                  <ResponsiveContainer width="100%" height={240}>
                    <BarChart data={regionalData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                      <XAxis dataKey="region" tick={{ fontSize: 11 }} />
                      <YAxis tick={{ fontSize: 11 }} />
                      <Tooltip />
                      <Bar dataKey="farmers" fill="#3b82f6" radius={[3, 3, 0, 0]} name="Farmers" />
                    </BarChart>
                  </ResponsiveContainer>
                </Card>

                <Card className="p-5 border border-slate-200 bg-white">
                  <h3 className="font-semibold text-slate-800 mb-4">Monthly Report Volume Trend</h3>
                  <ResponsiveContainer width="100%" height={240}>
                    <LineChart data={monthlySubmissions}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                      <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                      <YAxis tick={{ fontSize: 11 }} />
                      <Tooltip />
                      <Legend />
                      <Line type="monotone" dataKey="validated" stroke="#3b82f6" strokeWidth={2} dot={false} name="Validated" />
                      <Line type="monotone" dataKey="pending" stroke="#f59e0b" strokeWidth={2} dot={false} name="Pending" />
                    </LineChart>
                  </ResponsiveContainer>
                </Card>
              </div>

              {/* Key Insights */}
              <Card className="p-5 border border-slate-200 bg-white">
                <div className="flex items-center gap-2 mb-4">
                  <BookOpen className="w-5 h-5 text-blue-600" />
                  <h3 className="font-semibold text-slate-800">Key Insights — Q2 2024</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {[
                    { icon: Award, color: 'emerald', title: 'Top Performer', desc: 'Leyte region leads with 4.5 t/ha average yield, 6.7% above regional target.' },
                    { icon: AlertTriangle, color: 'amber', title: 'Attention Needed', desc: 'Samar reports 65% budget utilization. Investigate potential distribution bottlenecks.' },
                    { icon: TrendingUp, color: 'blue', title: 'Positive Trend', desc: 'Report submission volume up 13% vs Q1. Farmer engagement improving across all regions.' },
                  ].map(({ icon: Icon, color, title, desc }) => (
                    <div key={title} className={`p-4 rounded-xl bg-${color}-50 border border-${color}-100`}>
                      <div className="flex items-center gap-2 mb-2">
                        <Icon className={`w-4 h-4 text-${color}-600`} />
                        <span className={`font-semibold text-sm text-${color}-800`}>{title}</span>
                      </div>
                      <p className={`text-xs text-${color}-700 leading-relaxed`}>{desc}</p>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          )}

        </main>
      </div>
    </div>
  );
}
