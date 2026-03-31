'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  BookOpen, Award, User, BarChart2, CreditCard,
  Download, Play, Clock, CheckCircle, Calendar
} from 'lucide-react';
import { courses } from '@/lib/data/courses';
import { certifications } from '@/lib/data/certifications';
import { formatPrice } from '@/lib/utils';

const navItems = [
  { id: 'courses', label: 'My Courses', icon: BookOpen },
  { id: 'certificates', label: 'My Certificates', icon: Award },
  { id: 'profile', label: 'Profile', icon: User },
  { id: 'progress', label: 'Progress', icon: BarChart2 },
  { id: 'payments', label: 'Payments', icon: CreditCard },
];

const enrolledCourses = courses.slice(0, 3).map((c, i) => ({
  ...c,
  progress: [65, 30, 90][i],
  lastAccessed: ['2 days ago', '1 week ago', 'Yesterday'][i],
}));

const upcomingSessions = [
  { title: 'Live Q&A: Patent Drafting Tips', date: 'April 5, 2025', time: '6:00 PM IST', instructor: 'Adv. Rajesh Kumar' },
  { title: 'Mock Exam Review Session', date: 'April 12, 2025', time: '5:00 PM IST', instructor: 'Dr. Priya Sharma' },
];

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState('courses');

  return (
    <div className="min-h-screen bg-[#F8FAFC] pt-16">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="bg-gradient-to-r from-[#0A1628] to-[#1E3A8A] rounded-2xl p-6 mb-8 text-white flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-[#F59E0B] rounded-full flex items-center justify-center text-2xl font-bold">
              R
            </div>
            <div>
              <h1 className="text-xl font-bold">Welcome back, Rahul!</h1>
              <p className="text-[#94A3B8] text-sm">Continue your patent journey</p>
            </div>
          </div>
          <div className="hidden sm:flex items-center gap-6 text-center">
            <div>
              <p className="text-2xl font-bold text-[#F59E0B]">3</p>
              <p className="text-xs text-[#94A3B8]">Courses</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-[#F59E0B]">1</p>
              <p className="text-xs text-[#94A3B8]">Certificates</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-[#F59E0B]">62%</p>
              <p className="text-xs text-[#94A3B8]">Avg Progress</p>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl border border-[#E2E8F0] overflow-hidden">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center gap-3 px-5 py-4 text-sm font-medium transition-colors border-b border-[#E2E8F0] last:border-0 ${
                    activeTab === item.id
                      ? 'bg-[#0A1628] text-white'
                      : 'text-[#64748B] hover:bg-[#F8FAFC]'
                  }`}
                >
                  <item.icon className="w-4 h-4" />
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Main content */}
          <div className="lg:col-span-3 space-y-6">
            {/* My Courses */}
            {activeTab === 'courses' && (
              <div>
                <h2 className="text-xl font-bold text-[#0F172A] mb-4">My Courses</h2>
                <div className="space-y-4">
                  {enrolledCourses.map((course) => (
                    <div key={course.id} className="bg-white rounded-2xl border border-[#E2E8F0] p-5 flex gap-4">
                      <Image
                        src={course.image}
                        alt={course.title}
                        width={120}
                        height={80}
                        className="rounded-xl object-cover w-24 h-16 shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-[#0F172A] text-sm mb-1 truncate">{course.title}</h3>
                        <p className="text-xs text-[#64748B] mb-3">Last accessed: {course.lastAccessed}</p>
                        <div className="flex items-center gap-3">
                          <div className="flex-1 bg-[#E2E8F0] rounded-full h-2">
                            <div
                              className="bg-[#F59E0B] h-2 rounded-full transition-all"
                              style={{ width: `${course.progress}%` }}
                            />
                          </div>
                          <span className="text-xs font-semibold text-[#0F172A] shrink-0">{course.progress}%</span>
                        </div>
                      </div>
                      <Link
                        href={`/courses/${course.slug}`}
                        className="shrink-0 flex items-center gap-1 px-3 py-2 bg-[#0A1628] text-white text-xs font-semibold rounded-lg hover:bg-[#1E3A8A] transition-colors h-fit"
                      >
                        <Play className="w-3 h-3" /> Continue
                      </Link>
                    </div>
                  ))}
                </div>

                {/* Upcoming sessions */}
                <h2 className="text-xl font-bold text-[#0F172A] mt-8 mb-4">Upcoming Live Sessions</h2>
                <div className="space-y-3">
                  {upcomingSessions.map((session) => (
                    <div key={session.title} className="bg-white rounded-2xl border border-[#E2E8F0] p-5 flex items-center justify-between gap-4">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-[#EFF6FF] rounded-xl flex items-center justify-center shrink-0">
                          <Calendar className="w-6 h-6 text-[#1E3A8A]" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-[#0F172A] text-sm">{session.title}</h3>
                          <p className="text-xs text-[#64748B]">{session.date} at {session.time} • {session.instructor}</p>
                        </div>
                      </div>
                      <button className="shrink-0 px-3 py-2 bg-[#F59E0B] text-white text-xs font-semibold rounded-lg hover:bg-[#D97706] transition-colors">
                        Join
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Certificates */}
            {activeTab === 'certificates' && (
              <div>
                <h2 className="text-xl font-bold text-[#0F172A] mb-4">My Certificates</h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="bg-white rounded-2xl border border-[#E2E8F0] p-5">
                    <Image
                      src={certifications[0].image}
                      alt={certifications[0].name}
                      width={400}
                      height={280}
                      className="w-full rounded-xl mb-4"
                    />
                    <h3 className="font-semibold text-[#0F172A] mb-1">{certifications[0].name}</h3>
                    <p className="text-xs text-[#64748B] mb-4">Issued: March 2025 • Valid until: March 2028</p>
                    <button className="flex items-center gap-2 px-4 py-2 bg-[#0A1628] text-white text-xs font-semibold rounded-lg hover:bg-[#1E3A8A] transition-colors">
                      <Download className="w-3 h-3" /> Download Certificate
                    </button>
                  </div>
                  <div className="bg-[#F8FAFC] rounded-2xl border-2 border-dashed border-[#E2E8F0] p-5 flex flex-col items-center justify-center text-center">
                    <Award className="w-12 h-12 text-[#E2E8F0] mb-3" />
                    <p className="text-sm text-[#64748B] mb-3">Complete more courses to earn certificates</p>
                    <Link href="/courses" className="text-xs font-semibold text-[#1E3A8A] hover:text-[#F59E0B] transition-colors">
                      Browse Courses →
                    </Link>
                  </div>
                </div>
              </div>
            )}

            {/* Profile */}
            {activeTab === 'profile' && (
              <div>
                <h2 className="text-xl font-bold text-[#0F172A] mb-4">Edit Profile</h2>
                <div className="bg-white rounded-2xl border border-[#E2E8F0] p-6">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-20 h-20 bg-[#F59E0B] rounded-full flex items-center justify-center text-3xl font-bold text-white">
                      R
                    </div>
                    <button className="px-4 py-2 border border-[#E2E8F0] rounded-xl text-sm text-[#64748B] hover:border-[#0A1628] transition-colors">
                      Change Photo
                    </button>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    {[
                      { label: 'Full Name', value: 'Rahul Mehta', type: 'text' },
                      { label: 'Email', value: 'rahul@example.com', type: 'email' },
                      { label: 'Phone', value: '+91 98765 43210', type: 'tel' },
                      { label: 'Profession', value: 'Engineer', type: 'text' },
                    ].map((field) => (
                      <div key={field.label}>
                        <label className="block text-sm font-medium text-[#0F172A] mb-1">{field.label}</label>
                        <input
                          type={field.type}
                          defaultValue={field.value}
                          className="w-full px-4 py-2.5 border border-[#E2E8F0] rounded-xl text-sm focus:outline-none focus:border-[#1E3A8A]"
                        />
                      </div>
                    ))}
                  </div>
                  <button className="mt-6 px-6 py-3 bg-[#F59E0B] text-white font-semibold rounded-xl hover:bg-[#D97706] transition-colors">
                    Save Changes
                  </button>
                </div>
              </div>
            )}

            {/* Progress */}
            {activeTab === 'progress' && (
              <div>
                <h2 className="text-xl font-bold text-[#0F172A] mb-4">Learning Progress</h2>
                <div className="space-y-4">
                  {enrolledCourses.map((course) => (
                    <div key={course.id} className="bg-white rounded-2xl border border-[#E2E8F0] p-5">
                      <div className="flex items-center justify-between mb-3">
                        <h3 className="font-semibold text-[#0F172A] text-sm">{course.title}</h3>
                        <span className={`text-xs font-bold px-2 py-1 rounded-full ${
                          course.progress >= 80 ? 'bg-green-100 text-green-700' :
                          course.progress >= 50 ? 'bg-blue-100 text-blue-700' :
                          'bg-amber-100 text-amber-700'
                        }`}>
                          {course.progress >= 80 ? 'Almost Done' : course.progress >= 50 ? 'In Progress' : 'Just Started'}
                        </span>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="flex-1 bg-[#E2E8F0] rounded-full h-3">
                          <div
                            className="bg-gradient-to-r from-[#1E3A8A] to-[#F59E0B] h-3 rounded-full"
                            style={{ width: `${course.progress}%` }}
                          />
                        </div>
                        <span className="text-sm font-bold text-[#0F172A]">{course.progress}%</span>
                      </div>
                      <div className="flex items-center gap-4 mt-3 text-xs text-[#64748B]">
                        <span className="flex items-center gap-1"><CheckCircle className="w-3 h-3 text-[#10B981]" /> {Math.floor(course.modules * course.progress / 100)} of {course.modules} modules</span>
                        <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {course.lastAccessed}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Payments */}
            {activeTab === 'payments' && (
              <div>
                <h2 className="text-xl font-bold text-[#0F172A] mb-4">Payment History</h2>
                <div className="bg-white rounded-2xl border border-[#E2E8F0] overflow-hidden">
                  <table className="w-full text-sm">
                    <thead className="bg-[#F8FAFC] border-b border-[#E2E8F0]">
                      <tr>
                        <th className="text-left px-5 py-3 text-xs font-semibold text-[#64748B]">Course</th>
                        <th className="text-left px-5 py-3 text-xs font-semibold text-[#64748B]">Date</th>
                        <th className="text-left px-5 py-3 text-xs font-semibold text-[#64748B]">Amount</th>
                        <th className="text-left px-5 py-3 text-xs font-semibold text-[#64748B]">Invoice</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E2E8F0]">
                      {enrolledCourses.map((course) => (
                        <tr key={course.id}>
                          <td className="px-5 py-4 text-[#0F172A] font-medium truncate max-w-xs">{course.title}</td>
                          <td className="px-5 py-4 text-[#64748B]">Jan 2025</td>
                          <td className="px-5 py-4 text-[#0F172A] font-semibold">{formatPrice(course.price)}</td>
                          <td className="px-5 py-4">
                            <button className="flex items-center gap-1 text-[#1E3A8A] hover:text-[#F59E0B] transition-colors text-xs font-medium">
                              <Download className="w-3 h-3" /> Download
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
