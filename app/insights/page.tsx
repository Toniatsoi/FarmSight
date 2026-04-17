'use client';

import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ScatterChart,
  Scatter,
} from 'recharts';
import { TrendingUp, TrendingDown, AlertCircle, Target, Zap, Leaf, Calendar, Download } from 'lucide-react';

const yieldTrendData = [
  { month: 'Jan', rice: 2.1, corn: 1.5, coconut: 2.8 },
  { month: 'Feb', rice: 2.2, corn: 1.6, coconut: 2.9 },
  { month: 'Mar', rice: 2.4, corn: 1.8, coconut: 3.1 },
  { month: 'Apr', rice: 2.5, corn: 1.9, coconut: 3.2 },
  { month: 'May', rice: 2.6, corn: 2.0, coconut: 3.3 },
  { month: 'Jun', rice: 2.7, corn: 2.1, coconut: 3.4 },
];

const weatherImpactData = [
  { week: 'Wk 1', rainfall: 45, temperature: 28, yield: 2.3 },
  { week: 'Wk 2', rainfall: 32, temperature: 29, yield: 2.4 },
  { week: 'Wk 3', rainfall: 58, temperature: 27, yield: 2.5 },
  { week: 'Wk 4', rainfall: 42, temperature: 30, yield: 2.3 },
];

const cropsComparisonData = [
  { crop: 'Rice', currentYield: 2.5, potentialYield: 3.2, avgRegion: 2.8 },
  { crop: 'Corn', currentYield: 1.9, potentialYield: 2.4, avgRegion: 2.1 },
  { crop: 'Coconut', currentYield: 3.2, potentialYield: 3.8, avgRegion: 3.0 },
  { crop: 'Sugarcane', currentYield: 4.1, potentialYield: 5.0, avgRegion: 4.5 },
];

export default function InsightsPage() {
  return (
    <main className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b border-border bg-card sticky top-0 z-10">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Leaf className="h-8 w-8 text-primary" />
              <h1 className="text-2xl font-bold text-foreground">FarmSight</h1>
            </div>
            <div className="hidden md:flex items-center gap-8">
              <a href="/" className="text-sm font-medium text-muted-foreground hover:text-primary transition">
                Dashboard
              </a>
              <a href="/reports" className="text-sm font-medium text-muted-foreground hover:text-primary transition">
                Reports
              </a>
              <a href="/insights" className="text-sm font-medium text-primary font-semibold border-b-2 border-primary pb-1">
                Insights
              </a>
              <a href="/support" className="text-sm font-medium text-muted-foreground hover:text-primary transition">
                Support
              </a>
            </div>
          </div>
        </div>
      </nav>

      {/* Page Header */}
      <section className="border-b border-border bg-gradient-to-br from-primary/10 to-transparent px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-2">AI-Powered Insights</h2>
              <p className="text-muted-foreground">
                Advanced analytics and predictions for crop optimization
              </p>
            </div>
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90 flex items-center gap-2">
              <Download className="h-4 w-4" />
              Export Report
            </Button>
          </div>

          {/* Key Metrics */}
          <div className="grid gap-4 md:grid-cols-4">
            <Card className="border border-border bg-card p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-muted-foreground">Avg Yield Improvement</p>
                  <p className="text-2xl font-bold text-primary mt-1">+12.5%</p>
                </div>
                <TrendingUp className="h-8 w-8 text-green-500" />
              </div>
            </Card>
            <Card className="border border-border bg-card p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-muted-foreground">Potential Gains</p>
                  <p className="text-2xl font-bold text-primary mt-1">+₱2.3M</p>
                </div>
                <Target className="h-8 w-8 text-yellow-500" />
              </div>
            </Card>
            <Card className="border border-border bg-card p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-muted-foreground">Critical Alerts</p>
                  <p className="text-2xl font-bold text-red-500 mt-1">3</p>
                </div>
                <AlertCircle className="h-8 w-8 text-red-500" />
              </div>
            </Card>
            <Card className="border border-border bg-card p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-muted-foreground">Data Coverage</p>
                  <p className="text-2xl font-bold text-primary mt-1">94%</p>
                </div>
                <Zap className="h-8 w-8 text-blue-500" />
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Charts Section */}
      <section className="px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl space-y-8">
          {/* Yield Trend */}
          <Card className="border border-border bg-card p-6">
            <h3 className="text-lg font-semibold text-foreground mb-6">Yield Trends by Crop</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={yieldTrendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="month" stroke="#6b7280" />
                <YAxis stroke="#6b7280" />
                <Tooltip contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }} />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="rice"
                  stroke="#22c55e"
                  strokeWidth={3}
                  dot={{ fill: '#22c55e', r: 5 }}
                  name="Rice (tons/ha)"
                />
                <Line
                  type="monotone"
                  dataKey="corn"
                  stroke="#f59e0b"
                  strokeWidth={3}
                  dot={{ fill: '#f59e0b', r: 5 }}
                  name="Corn (tons/ha)"
                />
                <Line
                  type="monotone"
                  dataKey="coconut"
                  stroke="#3b82f6"
                  strokeWidth={3}
                  dot={{ fill: '#3b82f6', r: 5 }}
                  name="Coconut (tons/ha)"
                />
              </LineChart>
            </ResponsiveContainer>
          </Card>

          {/* Weather Impact */}
          <div className="grid gap-8 lg:grid-cols-2">
            <Card className="border border-border bg-card p-6">
              <h3 className="text-lg font-semibold text-foreground mb-6">Weather Impact on Yield</h3>
              <ResponsiveContainer width="100%" height={280}>
                <AreaChart data={weatherImpactData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="week" stroke="#6b7280" />
                  <YAxis stroke="#6b7280" />
                  <Tooltip contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }} />
                  <Legend />
                  <Area
                    type="monotone"
                    dataKey="rainfall"
                    fill="#93c5fd"
                    stroke="#3b82f6"
                    strokeWidth={2}
                    name="Rainfall (mm)"
                  />
                  <Area
                    type="monotone"
                    dataKey="temperature"
                    fill="#fecaca"
                    stroke="#ef4444"
                    strokeWidth={2}
                    name="Temperature (°C)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </Card>

            <Card className="border border-border bg-card p-6">
              <h3 className="text-lg font-semibold text-foreground mb-6">Yield vs Weather Correlation</h3>
              <ResponsiveContainer width="100%" height={280}>
                <ScatterChart data={weatherImpactData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis type="number" dataKey="rainfall" stroke="#6b7280" name="Rainfall (mm)" />
                  <YAxis type="number" dataKey="yield" stroke="#6b7280" name="Yield (tons/ha)" />
                  <Tooltip contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }} />
                  <Scatter name="Weekly Data Points" data={weatherImpactData} fill="#22c55e" />
                </ScatterChart>
              </ResponsiveContainer>
            </Card>
          </div>

          {/* Crop Comparison */}
          <Card className="border border-border bg-card p-6">
            <h3 className="text-lg font-semibold text-foreground mb-6">Current vs Potential Yield Comparison</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={cropsComparisonData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="crop" stroke="#6b7280" />
                <YAxis stroke="#6b7280" />
                <Tooltip contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }} />
                <Legend />
                <Bar dataKey="currentYield" fill="#22c55e" name="Current Yield" />
                <Bar dataKey="potentialYield" fill="#3b82f6" name="Potential Yield" />
                <Bar dataKey="avgRegion" fill="#f59e0b" name="Regional Average" />
              </BarChart>
            </ResponsiveContainer>
          </Card>

          {/* Recommendations */}
          <Card className="border border-border bg-card p-6">
            <h3 className="text-lg font-semibold text-foreground mb-4">AI Recommendations</h3>
            <div className="space-y-4">
              {[
                {
                  title: 'Optimize Irrigation Timing',
                  description: 'Based on rainfall patterns, reduce irrigation by 15% without affecting yield',
                  impact: 'Potential savings: ₱150,000',
                  priority: 'High',
                },
                {
                  title: 'Crop Rotation Strategy',
                  description: 'Rotate to corn in next season for better soil health and 8% yield increase',
                  impact: 'Potential gain: ₱180,000',
                  priority: 'Medium',
                },
                {
                  title: 'Pest Risk Alert',
                  description: 'Current weather patterns indicate increased pest activity risk',
                  impact: 'Action required',
                  priority: 'High',
                },
              ].map((rec, idx) => (
                <div key={idx} className="border border-border rounded-lg p-4 hover:bg-secondary/30 transition">
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="font-semibold text-foreground">{rec.title}</h4>
                    <span
                      className={`text-xs font-medium px-2 py-1 rounded-full ${
                        rec.priority === 'High'
                          ? 'bg-red-100 text-red-800'
                          : 'bg-yellow-100 text-yellow-800'
                      }`}
                    >
                      {rec.priority}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">{rec.description}</p>
                  <p className="text-sm font-medium text-primary">{rec.impact}</p>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card px-4 py-8 sm:px-6 lg:px-8 mt-12">
        <div className="mx-auto max-w-7xl text-center text-sm text-muted-foreground">
          <p>&copy; 2024 FarmSight. All rights reserved.</p>
        </div>
      </footer>
    </main>
  );
}
