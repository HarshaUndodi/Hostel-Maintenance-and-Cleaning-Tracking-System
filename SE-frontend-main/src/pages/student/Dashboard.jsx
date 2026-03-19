import { useState, useEffect } from 'react';
import {
  ClipboardCheck,
  Bell,
  Building2,
  Home,
  AlertCircle
} from 'lucide-react';
import { Card, LoadingSpinner } from '../../components/common';
import { useAuth } from '../../contexts/AuthContext';
import { authService, cleaningService } from '../../services';

const StudentDashboard = () => {
  const { user } = useAuth(); // Scoped user context containing hostelName
  const [loading, setLoading] = useState(true);
  const [dashboardData, setDashboardData] = useState({
    room_no: '',
    hostelName: '',
    lastCleaningDate: null,
    submissionsThisMonth: 0,
    openIssues: 0,
    recentCleanings: [],
  });

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      // Fetch data from the updated student dashboard controller
      const response = await authService.getCurrentUser();
      const data = response.data || {};

      // Fetch recent cleaning history logs filtered by room and hostel
      const historyResponse = await cleaningService.getStudentHistory({ limit: 5 });
      const historyLogs = historyResponse.data || [];

      setDashboardData({
        room_no: data.room_no || '',
        hostelName: data.hostelName || '',
        lastCleaningDate: data.stats?.lastCleaningDate || null,
        submissionsThisMonth: data.stats?.monthCount || 0,
        openIssues: data.stats?.openIssues || 0,
        recentCleanings: historyLogs,
      });
    } catch (error) {
      console.error('Failed to fetch dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const stats = [
    { title: 'Cleanings This Month', value: dashboardData.submissionsThisMonth.toString(), icon: ClipboardCheck, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { title: 'Pending Issues', value: dashboardData.openIssues.toString(), icon: AlertCircle, color: 'text-amber-600', bg: 'bg-amber-50' },
    { title: 'Your Room', value: dashboardData.room_no || 'N/A', icon: Home, color: 'text-blue-600', bg: 'bg-blue-50' },
  ];

  if (loading) {
    return <div className="flex justify-center py-20"><LoadingSpinner size="large" /></div>;
  }

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-8">
      {/* Welcome & Hostel Info Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-200 pb-6">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 font-serif mb-1">
            Welcome back, {user?.name || 'Student'}
          </h1>
          <p className="text-slate-600">
            Current status of cleaning services for your room.
          </p>
        </div>
        {/* Scoped Hostel Label */}
        <div className="flex items-center gap-3 px-5 py-2.5 bg-slate-100 border border-slate-200 rounded-2xl shadow-sm">
          <Building2 className="w-5 h-5 text-[#800000]" />
          <div>
            <p className="text-[10px] uppercase font-bold text-slate-500 leading-none mb-1 text-left">Assigned Hostel</p>
            <p className="text-sm font-bold text-slate-900 leading-none">{dashboardData.hostelName || 'General'}</p>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, index) => (
          <Card key={index} className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-all">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-sm font-medium text-slate-500 uppercase tracking-wider">{stat.title}</p>
                <h3 className="text-2xl font-bold text-slate-900 mt-1">{stat.value}</h3>
              </div>
              <div className={`p-3 rounded-2xl ${stat.bg} bg-opacity-50`}>
                <stat.icon className={`w-6 h-6 ${stat.color}`} />
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Notifications / Recent Activity Section */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-slate-900 font-serif flex items-center gap-2">
          <Bell className="w-5 h-5 text-[#800000]" />
          Recent Activity
        </h2>
        <Card className="p-0 bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="divide-y divide-slate-100">
            {dashboardData.recentCleanings.length > 0 ? (
              dashboardData.recentCleanings.map((cleaning, i) => (
                <div key={cleaning._id || i} className="p-5 flex items-center justify-between hover:bg-slate-50 transition-colors">
                  <div className="flex items-center gap-4 text-left">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${cleaning.cleanstatus === 'Verified' ? 'bg-emerald-50' : 'bg-amber-50'}`}>
                      <ClipboardCheck className={`w-5 h-5 ${cleaning.cleanstatus === 'Verified' ? 'text-emerald-600' : 'text-amber-600'}`} />
                    </div>
                    <div>
                      <p className="font-bold text-slate-900 leading-tight">
                        {cleaning.cleaningType?.join(', ') || 'Room Service'}
                      </p>
                      <p className="text-xs text-slate-500 mt-1">
                        Performed by {cleaning.worker?.name || 'Staff'} • {cleaning.cleanstatus}
                      </p>
                    </div>
                  </div>
                  <p className="text-sm text-slate-400 font-medium">
                    {new Date(cleaning.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                  </p>
                </div>
              ))
            ) : (
              <div className="p-10 text-center text-slate-500">
                No recent activity recorded for this room in {dashboardData.hostelName}.
              </div>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
};

export default StudentDashboard;