'use client';

import { useRouter } from 'next/navigation';
import { Leaf, ShieldCheck, ArrowRight, Sprout, BarChart3, Users } from 'lucide-react';

export default function HomePage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="border-b border-border bg-card/80 backdrop-blur-sm px-6 py-4 flex items-center gap-3">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center">
            <Leaf className="w-5 h-5 text-primary-foreground" />
          </div>
          <span className="text-xl font-bold text-foreground">FarmSight</span>
        </div>
        <span className="text-xs text-muted-foreground ml-1 mt-1">Philippines</span>
      </header>

      {/* Hero */}
      <main className="flex-1 flex flex-col items-center justify-center px-4 py-16">
        <div className="text-center max-w-2xl mb-14">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary rounded-full px-4 py-1.5 text-sm font-medium mb-6">
            <Sprout className="w-4 h-4" />
            AI-Powered Crop Yield Prediction
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-5 leading-tight">
            Welcome to <span className="text-primary">FarmSight</span>
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed">
            An intelligent platform connecting Philippine farmers with the Department of Agriculture.
            Select your portal to get started.
          </p>
        </div>

        {/* Portal Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-3xl">
          {/* Farmer Portal */}
          <button
            onClick={() => router.push('/farmer')}
            className="group relative bg-card border-2 border-border rounded-2xl p-8 text-left hover:border-primary hover:shadow-xl transition-all duration-300 cursor-pointer"
          >
            <div className="w-14 h-14 rounded-2xl bg-green-100 flex items-center justify-center mb-5 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
              <Sprout className="w-7 h-7 text-green-600 group-hover:text-white transition-colors" />
            </div>
            <h2 className="text-2xl font-bold text-foreground mb-2">Farmer Portal</h2>
            <p className="text-muted-foreground text-sm mb-6 leading-relaxed">
              Access your farm dashboard, submit crop reports, get AI-powered yield predictions, and connect with agricultural experts.
            </p>
            <ul className="space-y-2 mb-6">
              {['Crop yield predictions', 'Submit farm reports', 'Expert consultations', 'Farming insights'].map((feat) => (
                <li key={feat} className="flex items-center gap-2 text-sm text-muted-foreground">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                  {feat}
                </li>
              ))}
            </ul>
            <div className="flex items-center gap-2 text-primary font-semibold text-sm">
              Enter Farmer Portal
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
            <div className="absolute top-4 right-4 bg-green-100 text-green-700 text-xs font-medium px-2.5 py-1 rounded-full">
              For Farmers
            </div>
          </button>

          {/* DA Admin Portal */}
          <button
            onClick={() => router.push('/admin')}
            className="group relative bg-card border-2 border-border rounded-2xl p-8 text-left hover:border-blue-500 hover:shadow-xl transition-all duration-300 cursor-pointer"
          >
            <div className="w-14 h-14 rounded-2xl bg-blue-100 flex items-center justify-center mb-5 group-hover:bg-blue-600 group-hover:scale-110 transition-all duration-300">
              <ShieldCheck className="w-7 h-7 text-blue-600 group-hover:text-white transition-colors" />
            </div>
            <h2 className="text-2xl font-bold text-foreground mb-2">DA Admin Portal</h2>
            <p className="text-muted-foreground text-sm mb-6 leading-relaxed">
              Department of Agriculture dashboard for monitoring regional data, managing farmers, approving reports, and policy oversight.
            </p>
            <ul className="space-y-2 mb-6">
              {['Regional overview & analytics', 'Farmer management', 'Report validation', 'Policy & program tools'].map((feat) => (
                <li key={feat} className="flex items-center gap-2 text-sm text-muted-foreground">
                  <div className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                  {feat}
                </li>
              ))}
            </ul>
            <div className="flex items-center gap-2 text-blue-600 font-semibold text-sm">
              Enter DA Admin Portal
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
            <div className="absolute top-4 right-4 bg-blue-100 text-blue-700 text-xs font-medium px-2.5 py-1 rounded-full">
              DA Personnel Only
            </div>
          </button>
        </div>

        {/* Stats row */}
        <div className="flex flex-wrap justify-center gap-10 mt-16 text-center">
          {[
            { icon: Users, value: '12,400+', label: 'Registered Farmers' },
            { icon: BarChart3, value: '94%', label: 'Prediction Accuracy' },
            { icon: Leaf, value: '5 Crops', label: 'Currently Supported' },
          ].map(({ icon: Icon, value, label }) => (
            <div key={label} className="flex flex-col items-center gap-1">
              <Icon className="w-5 h-5 text-primary mb-1" />
              <span className="text-2xl font-bold text-foreground">{value}</span>
              <span className="text-sm text-muted-foreground">{label}</span>
            </div>
          ))}
        </div>
      </main>

      <footer className="border-t border-border py-5 text-center text-xs text-muted-foreground">
        © 2024 FarmSight — Department of Agriculture, Philippines. All rights reserved.
      </footer>
    </div>
  );
}
