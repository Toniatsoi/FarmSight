'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  AreaChart,
  Area,
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import {
  TrendingUp,
  ArrowLeft,
  Leaf,
  MessageSquare,
  Database,
  BarChart3,
  MapPin,
  Search,
  Filter,
  Download,
  Eye,
  Edit2,
  ChevronDown,
  AlertCircle,
  Target,
  Phone,
  Mail,
  MapPinIcon,
  Send,
  Users2,
} from 'lucide-react';

// Data for charts
const cropTrendData = [
  { month: 'Jan', rice: 4200, corn: 2400, coconut: 2200 },
  { month: 'Feb', rice: 3800, corn: 2800, coconut: 2500 },
  { month: 'Mar', rice: 4500, corn: 3200, coconut: 2800 },
  { month: 'Apr', rice: 5100, corn: 3800, coconut: 3100 },
  { month: 'May', rice: 4800, corn: 3500, coconut: 3400 },
  { month: 'Jun', rice: 5600, corn: 4200, coconut: 3800 },
];

const predictionData = [
  { name: 'High Yield', value: 45 },
  { name: 'Moderate Yield', value: 35 },
  { name: 'Low Yield', value: 20 },
];

const weatherImpactData = [
  { month: 'Jan', rainfall: 120, yield: 4200 },
  { month: 'Feb', rainfall: 95, yield: 3800 },
  { month: 'Mar', rainfall: 140, yield: 4500 },
  { month: 'Apr', rainfall: 165, yield: 5100 },
  { month: 'May', rainfall: 150, yield: 4800 },
  { month: 'Jun', rainfall: 180, yield: 5600 },
];

const correlationData = [
  { rainfall: 120, yield: 4200 },
  { rainfall: 95, yield: 3800 },
  { rainfall: 140, yield: 4500 },
  { rainfall: 165, yield: 5100 },
  { rainfall: 150, yield: 4800 },
  { rainfall: 180, yield: 5600 },
  { rainfall: 110, yield: 3900 },
  { rainfall: 155, yield: 5000 },
];

const yieldComparisonData = [
  { crop: 'Rice', current: 4500, potential: 5500 },
  { crop: 'Corn', current: 3200, potential: 4200 },
  { crop: 'Coconut', current: 3100, potential: 3900 },
  { crop: 'Sugarcane', current: 2800, potential: 3800 },
];

const COLORS = ['#22c55e', '#f59e0b', '#ef4444'];

// Report data
const recentReports = [
  {
    id: 1,
    farmer: 'Edrean Supremo',
    farm: 'Eds Farm',
    crop: 'Rice',
    province: 'Loon, Bohol',
    hectares: 2.5,
    plantingDate: '2024-01-15',
    estimatedYield: '2.5 tons/hectare',
    status: 'Validated',
  },
  {
    id: 2,
    farmer: 'Jehu Mamac',
    farm: 'Umahan ni Daddy Jehu',
    crop: 'Corn',
    province: 'Macaas, Bohol',
    hectares: 3.2,
    plantingDate: '2024-01-20',
    estimatedYield: '3.1 tons/hectare',
    status: 'Validated',
  },
  {
    id: 3,
    farmer: 'Leonard Anthony Quijada',
    farm: 'Farm ni Kawhi',
    crop: 'Coconut',
    province: 'Dauis, Bohol',
    hectares: 5.0,
    plantingDate: '2023-11-10',
    estimatedYield: '3.0 tons/hectare',
    status: 'Pending Review',
  },
  {
    id: 4,
    farmer: 'Myrhh Lomantas',
    farm: 'Petra Crops',
    crop: 'Rice',
    province: 'Balilihan, Bohol',
    hectares: 1.8,
    plantingDate: '2024-02-01',
    estimatedYield: '2.2 tons/hectare',
    status: 'Validated',
  },
];

// Consultations data
const consultationsData = [
  {
    id: 1,
    expert: 'Dr. Jehu Mamac',
    topic: 'Pest Management in Rice',
    farmer: 'Edrean Supremo',
    status: 'Resolved',
    responseTime: '2 hours',
    date: '2024-04-05',
  },
  {
    id: 2,
    expert: 'Engr. VJ Anunciado',
    topic: 'Irrigation System Optimization',
    farmer: 'Leonard Anthony Quijada',
    status: 'In Progress',
    responseTime: 'Waiting',
    date: '2024-04-07',
  },
  {
    id: 3,
    expert: 'Dr. Carlo Batang',
    topic: 'Soil Health Improvement',
    farmer: 'Myrhh Lomantas',
    status: 'Resolved',
    responseTime: '4 hours',
    date: '2024-04-04',
  },
];

// FAQ data
const faqData = [
  {
    question: 'How often should I report my farm data?',
    answer: 'We recommend weekly reports during the growing season to ensure accurate predictions. Monthly reports are acceptable during off-seasons.',
  },
  {
    question: 'What crops are currently supported?',
    answer: 'FarmSight currently supports Rice, Corn, Coconut, Sugarcane, and Vegetable crops. More crops will be added based on user demand.',
  },
  {
    question: 'How accurate are the yield predictions?',
    answer: 'Our AI engine has an average accuracy of 94% based on historical data and current weather patterns. Accuracy improves with more data points.',
  },
  {
    question: 'Can I use the app offline?',
    answer: 'Yes! FarmSight works offline. Your data will sync automatically when you regain internet connection.',
  },
  {
    question: 'How do I contact an expert?',
    answer: 'Simply navigate to the Support section and click "Ask an Expert". You can describe your issue and will be connected with a DA specialist.',
  },
];

// Recommendations data
const recommendationsData = [
  {
    id: 1,
    title: 'Increase Nitrogen Fertilizer',
    description: 'Current soil analysis shows low nitrogen levels',
    impact: '+₱45,000 potential gain',
    priority: 'High',
  },
  {
    id: 2,
    title: 'Optimize Irrigation Schedule',
    description: 'Weather forecast indicates optimal water availability',
    impact: '+₱32,000 potential gain',
    priority: 'High',
  },
  {
    id: 3,
    title: 'Pest Prevention Strategy',
    description: 'Historical data shows pest risk in your area this season',
    impact: '+₱28,000 potential gain',
    priority: 'Medium',
  },
];

export default function Dashboard() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<'dashboard' | 'reports' | 'insights' | 'support'>('dashboard');
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredReports = recentReports.filter(
    (report) =>
      report.farmer.toLowerCase().includes(searchQuery.toLowerCase()) ||
      report.farm.toLowerCase().includes(searchQuery.toLowerCase()) ||
      report.province.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <button onClick={() => router.push('/')} className="flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors text-sm mr-2">
                <ArrowLeft className="w-4 h-4" />
                Home
              </button>
              <div className="w-px h-5 bg-border" />
              <Leaf className="w-8 h-8 text-accent" />
              <h1 className="text-2xl font-bold text-foreground">FarmSight</h1>
              <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-medium ml-1">Farmer</span>
            </div>
            <nav className="hidden md:flex items-center gap-1">
              <button
                onClick={() => setActiveTab('dashboard')}
                className={`px-4 py-2 rounded-md font-medium transition-colors ${
                  activeTab === 'dashboard'
                    ? 'bg-accent text-accent-foreground'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                Dashboard
              </button>
              <button
                onClick={() => setActiveTab('reports')}
                className={`px-4 py-2 rounded-md font-medium transition-colors ${
                  activeTab === 'reports'
                    ? 'bg-accent text-accent-foreground'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                Reports
              </button>
              <button
                onClick={() => setActiveTab('insights')}
                className={`px-4 py-2 rounded-md font-medium transition-colors ${
                  activeTab === 'insights'
                    ? 'bg-accent text-accent-foreground'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                Insights
              </button>
              <button
                onClick={() => setActiveTab('support')}
                className={`px-4 py-2 rounded-md font-medium transition-colors ${
                  activeTab === 'support'
                    ? 'bg-accent text-accent-foreground'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                Support
              </button>
            </nav>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Dashboard Tab */}
        {activeTab === 'dashboard' && (
          <div className="space-y-8">
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-2">Welcome to FarmSight</h2>
              <p className="text-muted-foreground">
                AI-powered platform helping farmers and Department of Agriculture personnel predict crop yields and optimize farming practices.
              </p>
            </div>

            {/* Metrics Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { label: 'Total Reports', value: '1,248', icon: BarChart3, color: 'bg-green-50 text-green-600' },
                { label: 'Validated Data', value: '94%', icon: Database, color: 'bg-blue-50 text-blue-600' },
                { label: 'Active Farmers', value: '856', icon: Leaf, color: 'bg-emerald-50 text-emerald-600' },
                { label: 'Active Consultations', value: '342', icon: MessageSquare, color: 'bg-amber-50 text-amber-600' },
              ].map((metric, idx) => {
                const Icon = metric.icon;
                return (
                  <Card key={idx} className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground mb-1">{metric.label}</p>
                        <p className="text-3xl font-bold text-foreground">{metric.value}</p>
                      </div>
                      <div className={`p-3 rounded-lg ${metric.color}`}>
                        <Icon className="w-6 h-6" />
                      </div>
                    </div>
                  </Card>
                );
              })}
            </div>

            {/* Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="p-6">
                <h3 className="text-lg font-semibold text-foreground mb-4">Monthly Production Trends</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={cropTrendData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="rice" stroke="#22c55e" strokeWidth={2} />
                    <Line type="monotone" dataKey="corn" stroke="#f59e0b" strokeWidth={2} />
                    <Line type="monotone" dataKey="coconut" stroke="#3b82f6" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </Card>

              <Card className="p-6">
                <h3 className="text-lg font-semibold text-foreground mb-4">Yield Predictions Distribution</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={predictionData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, value }) => `${name} ${value}%`}
                      outerRadius={100}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {predictionData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </Card>
            </div>

            {/* Features Section */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                {
                  icon: BarChart3,
                  title: 'Farmer Reporting',
                  description: 'Easy mobile and web forms for data submission',
                },
                {
                  icon: TrendingUp,
                  title: 'Predictive Analytics',
                  description: 'AI engine for accurate yield predictions',
                },
                {
                  icon: MessageSquare,
                  title: 'Expert Consultation',
                  description: 'Direct communication with DA specialists',
                },
                {
                  icon: Database,
                  title: 'Offline Support',
                  description: 'Works offline with automatic data sync',
                },
              ].map((feature, idx) => {
                const Icon = feature.icon;
                return (
                  <Card key={idx} className="p-6">
                    <Icon className="w-8 h-8 text-accent mb-3" />
                    <h3 className="font-semibold text-foreground mb-2">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                  </Card>
                );
              })}
            </div>

            {/* Recent Reports Preview */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">Recent Farmer Reports</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left py-3 px-4 font-semibold text-foreground">Farmer</th>
                      <th className="text-left py-3 px-4 font-semibold text-foreground">Crop</th>
                      <th className="text-left py-3 px-4 font-semibold text-foreground">Location</th>
                      <th className="text-left py-3 px-4 font-semibold text-foreground">Est. Yield</th>
                      <th className="text-left py-3 px-4 font-semibold text-foreground">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentReports.slice(0, 4).map((report) => (
                      <tr key={report.id} className="border-b border-border hover:bg-muted/50">
                        <td className="py-3 px-4">{report.farmer}</td>
                        <td className="py-3 px-4">{report.crop}</td>
                        <td className="py-3 px-4 flex items-center gap-1">
                          <MapPin className="w-4 h-4" />
                          {report.province}
                        </td>
                        <td className="py-3 px-4">{report.estimatedYield}</td>
                        <td className="py-3 px-4">
                          <span
                            className={`px-3 py-1 rounded-full text-xs font-medium ${
                              report.status === 'Validated'
                                ? 'bg-green-100 text-green-800'
                                : 'bg-amber-100 text-amber-800'
                            }`}
                          >
                            {report.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <Button onClick={() => setActiveTab('reports')} className="mt-4 w-full">
                View All Reports
              </Button>
            </Card>
          </div>
        )}

        {/* Reports Tab */}
        {activeTab === 'reports' && (
          <div className="space-y-6">
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-2">Farmer Reports</h2>
              <p className="text-muted-foreground">Manage and track all farmer crop reports and data submissions</p>
            </div>

            {/* Search and Filter */}
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
                <Input
                  placeholder="Search by farmer name, farm, or location..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Button variant="outline" className="flex items-center gap-2">
                <Filter className="w-4 h-4" />
                Filter
              </Button>
              <Button variant="outline" className="flex items-center gap-2">
                <Download className="w-4 h-4" />
                Export
              </Button>
            </div>

            {/* Reports Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredReports.map((report) => (
                <Card key={report.id} className="p-6 hover:shadow-lg transition-shadow">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="font-semibold text-foreground">{report.farmer}</h3>
                      <p className="text-sm text-muted-foreground">{report.farm}</p>
                    </div>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        report.status === 'Validated'
                          ? 'bg-green-100 text-green-800'
                          : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {report.status}
                    </span>
                  </div>

                  <div className="space-y-3 mb-4">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Leaf className="w-4 h-4" />
                      <span>{report.crop}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <MapPin className="w-4 h-4" />
                      <span>{report.province}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <span>{report.hectares} hectares | Planted: {report.plantingDate}</span>
                    </div>
                  </div>

                  <div className="bg-muted p-3 rounded-lg mb-4">
                    <p className="text-xs text-muted-foreground mb-1">Estimated Yield</p>
                    <p className="text-lg font-bold text-accent">{report.estimatedYield}</p>
                  </div>

                  <div className="flex gap-2">
                    <Button size="sm" variant="outline" className="flex-1 gap-2">
                      <Eye className="w-4 h-4" />
                      View
                    </Button>
                    <Button size="sm" variant="outline" className="flex-1 gap-2">
                      <Edit2 className="w-4 h-4" />
                      Edit
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Insights Tab */}
        {activeTab === 'insights' && (
          <div className="space-y-6">
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-2">Analytics & Insights</h2>
              <p className="text-muted-foreground">Advanced data analysis and AI-powered recommendations</p>
            </div>

            {/* Key Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { label: 'Yield Improvement', value: '+12.5%', icon: TrendingUp, color: 'bg-green-50 text-green-600' },
                { label: 'Potential Gains', value: '₱2.3M', icon: Target, color: 'bg-blue-50 text-blue-600' },
                { label: 'Critical Alerts', value: '8', icon: AlertCircle, color: 'bg-red-50 text-red-600' },
                { label: 'Data Coverage', value: '98.5%', icon: Database, color: 'bg-purple-50 text-purple-600' },
              ].map((metric, idx) => {
                const Icon = metric.icon;
                return (
                  <Card key={idx} className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground mb-1">{metric.label}</p>
                        <p className="text-3xl font-bold text-foreground">{metric.value}</p>
                      </div>
                      <div className={`p-3 rounded-lg ${metric.color}`}>
                        <Icon className="w-6 h-6" />
                      </div>
                    </div>
                  </Card>
                );
              })}
            </div>

            {/* Charts Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="p-6">
                <h3 className="text-lg font-semibold text-foreground mb-4">Yield Trends by Crop</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={cropTrendData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="rice" stroke="#22c55e" strokeWidth={2} />
                    <Line type="monotone" dataKey="corn" stroke="#f59e0b" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </Card>

              <Card className="p-6">
                <h3 className="text-lg font-semibold text-foreground mb-4">Weather Impact on Yield</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={weatherImpactData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Area type="monotone" dataKey="rainfall" fill="#3b82f6" stroke="#3b82f6" />
                    <Area type="monotone" dataKey="yield" fill="#22c55e" stroke="#22c55e" />
                  </AreaChart>
                </ResponsiveContainer>
              </Card>

              <Card className="p-6">
                <h3 className="text-lg font-semibold text-foreground mb-4">Rainfall vs Yield Correlation</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <ScatterChart data={correlationData} margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="rainfall" name="Rainfall (mm)" />
                    <YAxis dataKey="yield" name="Yield (kg)" />
                    <Tooltip cursor={{ strokeDasharray: '3 3' }} />
                    <Scatter name="Correlation" data={correlationData} fill="#22c55e" />
                  </ScatterChart>
                </ResponsiveContainer>
              </Card>

              <Card className="p-6">
                <h3 className="text-lg font-semibold text-foreground mb-4">Current vs Potential Yield</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={yieldComparisonData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="crop" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="current" fill="#f59e0b" />
                    <Bar dataKey="potential" fill="#22c55e" />
                  </BarChart>
                </ResponsiveContainer>
              </Card>
            </div>

            {/* Recommendations */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">AI Recommendations</h3>
              <div className="space-y-4">
                {recommendationsData.map((rec) => (
                  <div key={rec.id} className="p-4 bg-muted rounded-lg border border-border">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h4 className="font-semibold text-foreground">{rec.title}</h4>
                          <span
                            className={`px-2 py-1 rounded text-xs font-medium ${
                              rec.priority === 'High'
                                ? 'bg-red-100 text-red-800'
                                : 'bg-amber-100 text-amber-800'
                            }`}
                          >
                            {rec.priority}
                          </span>
                        </div>
                        <p className="text-sm text-muted-foreground">{rec.description}</p>
                        <p className="text-sm font-semibold text-accent mt-2">{rec.impact}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        )}

        {/* Support Tab */}
        {activeTab === 'support' && (
          <div className="space-y-6">
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-2">Support & Resources</h2>
              <p className="text-muted-foreground">Get help from experts and access farming resources</p>
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { icon: MessageSquare, title: 'Ask an Expert', description: 'Get advice from DA specialists' },
                { icon: Phone, title: 'Call Support', description: 'Speak with our team' },
                { icon: Database, title: 'View Guides', description: 'Access farming resources' },
                { icon: Users2, title: 'Join Community', description: 'Connect with other farmers' },
              ].map((action, idx) => {
                const Icon = action.icon;
                return (
                  <Card key={idx} className="p-6 hover:shadow-lg transition-shadow cursor-pointer">
                    <Icon className="w-8 h-8 text-accent mb-3" />
                    <h3 className="font-semibold text-foreground mb-1">{action.title}</h3>
                    <p className="text-sm text-muted-foreground">{action.description}</p>
                  </Card>
                );
              })}
            </div>

            {/* Consultations Section */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">Your Consultations</h3>
              <div className="space-y-4">
                {consultationsData.map((consultation) => (
                  <div key={consultation.id} className="p-4 bg-muted rounded-lg border border-border">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h4 className="font-semibold text-foreground">{consultation.expert}</h4>
                        <p className="text-sm text-muted-foreground">{consultation.topic}</p>
                        <p className="text-xs text-muted-foreground mt-1">
                          Asked by: {consultation.farmer} on {consultation.date}
                        </p>
                      </div>
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium ${
                          consultation.status === 'Resolved'
                            ? 'bg-green-100 text-green-800'
                            : 'bg-blue-100 text-blue-800'
                        }`}
                      >
                        {consultation.status}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground mt-2">Response time: {consultation.responseTime}</p>
                  </div>
                ))}
              </div>
            </Card>

            {/* FAQ Section */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">Frequently Asked Questions</h3>
              <div className="space-y-3">
                {faqData.map((item, idx) => (
                  <div key={idx} className="border border-border rounded-lg">
                    <button
                      onClick={() => setExpandedFaq(expandedFaq === idx ? null : idx)}
                      className="w-full p-4 flex items-center justify-between hover:bg-muted transition-colors"
                    >
                      <span className="font-medium text-foreground text-left">{item.question}</span>
                      <ChevronDown
                        className={`w-5 h-5 text-muted-foreground transition-transform ${
                          expandedFaq === idx ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {expandedFaq === idx && (
                      <div className="px-4 py-3 bg-muted border-t border-border">
                        <p className="text-sm text-muted-foreground">{item.answer}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </Card>

            {/* Contact Section */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-foreground mb-6">Contact Us</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                {[
                  { icon: Phone, label: 'Phone', value: '+63 (2) 8123-0000' },
                  { icon: Mail, label: 'Email', value: 'support@agropredict.gov.ph' },
                  { icon: MapPinIcon, label: 'Address', value: 'Tagbilaran City, Bohol' },
                ].map((contact, idx) => {
                  const Icon = contact.icon;
                  return (
                    <div key={idx} className="flex items-start gap-3">
                      <Icon className="w-6 h-6 text-accent mt-1" />
                      <div>
                        <p className="text-sm text-muted-foreground">{contact.label}</p>
                        <p className="font-medium text-foreground">{contact.value}</p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Contact Form */}
              <form className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-foreground">Name</label>
                  <Input placeholder="Your name" className="mt-1" />
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground">Email</label>
                  <Input placeholder="your@email.com" className="mt-1" />
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground">Message</label>
                  <textarea
                    placeholder="How can we help?"
                    className="mt-1 w-full min-h-24 px-3 py-2 border border-border rounded-md text-foreground bg-background"
                  />
                </div>
                <Button className="w-full gap-2">
                  <Send className="w-4 h-4" />
                  Send Message
                </Button>
              </form>
            </Card>
          </div>
        )}
      </main>
    </div>
  );
}
