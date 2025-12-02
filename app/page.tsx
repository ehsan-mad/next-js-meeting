import Link from 'next/link';
import { Calendar, Plus, Users, Download } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export default function Home() {
  return (
    <div className="min-h-[calc(100vh-4rem)] bg-linear-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Hero Section with Gradient Background */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
          <div className="text-center">
            <div className="flex justify-center mb-8">
              <div className="relative">
                <div className="absolute inset-0 bg-blue-400 rounded-full blur-2xl opacity-50 animate-pulse"></div>
                <div className="relative bg-linear-to-br from-blue-500 to-purple-600 p-6 rounded-3xl shadow-2xl">
                  <Calendar className="w-16 h-16 text-white" />
                </div>
              </div>
            </div>
            <h1 className="text-5xl sm:text-6xl font-extrabold mb-6 bg-linear-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent dark:from-blue-400 dark:via-purple-400 dark:to-pink-400">
              Welcome to Meeting Scheduler
            </h1>
            <p className="text-xl sm:text-2xl text-gray-600 dark:text-gray-300 mb-10 max-w-3xl mx-auto leading-relaxed">
              Simple and efficient meeting management with participant tracking,
              conflict detection, and calendar export.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link href="/meetings">
                <Button variant="primary" className="text-lg px-10 py-4 shadow-xl hover:shadow-2xl">
                  <Calendar className="w-5 h-5 mr-2" />
                  View Meetings
                </Button>
              </Link>
              <Link href="/meetings/create">
                <Button variant="secondary" className="text-lg px-10 py-4 shadow-lg hover:shadow-xl">
                  <Plus className="w-5 h-5 mr-2" />
                  Create Meeting
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12 bg-linear-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent dark:from-blue-400 dark:via-purple-400 dark:to-pink-400">Powerful Features</h2>
          <div className="grid md:grid-cols-3 gap-8">
          <Link href="/meetings" className="block">
            <div className="group relative overflow-hidden text-center p-8 bg-white dark:bg-slate-800 rounded-2xl border-2 border-blue-200 dark:border-blue-500/50 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 hover:border-blue-400 dark:hover:border-blue-400 cursor-pointer">
              <div className="absolute inset-0 bg-linear-to-br from-blue-50 dark:from-blue-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="relative">
                <div className="flex justify-center mb-6">
                  <div className="p-5 bg-linear-to-br from-blue-500 to-blue-600 rounded-2xl shadow-lg group-hover:scale-110 transition-transform duration-300">
                    <Calendar className="w-12 h-12 text-white" />
                  </div>
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                  Meeting Management
                </h3>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                  Create, update, and delete meetings with ease. Set times and add descriptions.
                </p>
              </div>
            </div>
          </Link>

          <Link href="/meetings" className="block">
            <div className="group relative overflow-hidden text-center p-8 bg-white dark:bg-slate-800 rounded-2xl border-2 border-purple-200 dark:border-purple-500/50 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 hover:border-purple-400 dark:hover:border-purple-400 cursor-pointer">
              <div className="absolute inset-0 bg-linear-to-br from-purple-50 dark:from-purple-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="relative">
                <div className="flex justify-center mb-6">
                  <div className="p-5 bg-linear-to-br from-purple-500 to-purple-600 rounded-2xl shadow-lg group-hover:scale-110 transition-transform duration-300">
                    <Users className="w-12 h-12 text-white" />
                  </div>
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                  Participant Tracking
                </h3>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                  Add participants to meetings and track attendance with conflict detection.
                </p>
              </div>
            </div>
          </Link>

          <Link href="/meetings/create" className="block">
            <div className="group relative overflow-hidden text-center p-8 bg-white dark:bg-slate-800 rounded-2xl border-2 border-green-200 dark:border-green-500/50 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 hover:border-green-400 dark:hover:border-green-400 cursor-pointer">
              <div className="absolute inset-0 bg-linear-to-br from-green-50 dark:from-green-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="relative">
                <div className="flex justify-center mb-6">
                  <div className="p-5 bg-linear-to-br from-green-500 to-green-600 rounded-2xl shadow-lg group-hover:scale-110 transition-transform duration-300">
                    <Download className="w-12 h-12 text-white" />
                  </div>
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                  Calendar Export
                </h3>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                  Export meetings to ICS format for easy import into your calendar app.
                </p>
              </div>
            </div>
          </Link>
          </div>
        </div>
      </div>
    </div>
  );
}