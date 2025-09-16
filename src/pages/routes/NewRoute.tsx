import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, Clock, MapPin, PlusCircle, Route as RouteIcon, Save, User, ArrowLeft } from 'lucide-react';
import { createRoute, getSalesReps } from '@/mock/routes';
import { SalesRep, Route as RouteType } from '@/types/route';

const NewRoute: React.FC = () => {
  const navigate = useNavigate();
  const [routeName, setRouteName] = useState('');
  const [routeCode, setRouteCode] = useState('');
  const [salesRepId, setSalesRepId] = useState('');
  const [salesReps, setSalesReps] = useState<SalesRep[]>([]);
  const [routeDate, setRouteDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [plannedStartTime, setPlannedStartTime] = useState('09:00');
  const [plannedEndTime, setPlannedEndTime] = useState('17:00');
  const [frequency, setFrequency] = useState<RouteType['frequency']>('daily');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    getSalesReps()
      .then((reps) => {
        setSalesReps(reps);
        if (!salesRepId && reps.length > 0) {
          setSalesRepId(reps[0].id);
        }
      })
      .catch(() => setSalesReps([]));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const selectedSalesRep = salesReps.find(r => r.id === salesRepId);

  const canSubmit = routeName.trim().length >= 2 && !!selectedSalesRep;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmit || !selectedSalesRep) return;
    setSubmitting(true);
    try {
      await createRoute({
        routeName,
        routeCode,
        assignedSalesRep: selectedSalesRep,
        routeDate,
        plannedStartTime,
        plannedEndTime,
        frequency,
      });
      navigate('/routes');
    } catch (err) {
      // eslint-disable-next-line no-alert
      alert('Failed to create route. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/20 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800">
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-600/10 via-purple-600/5 to-pink-600/10"></div>
        <div className="relative px-4 sm:px-6 lg:px-8 py-8">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <button
                  onClick={() => navigate('/routes')}
                  className="group p-3 bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl border border-white/20 dark:border-gray-700/50 rounded-xl hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5"
                >
                  <ArrowLeft className="h-5 w-5 text-gray-600 dark:text-gray-300 group-hover:text-indigo-600 dark:group-hover:text-indigo-400" />
                </button>
                <div className="flex items-center space-x-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 via-purple-600 to-pink-600 rounded-2xl flex items-center justify-center shadow-xl">
                    <RouteIcon className="h-8 w-8 text-white" />
                  </div>
                  <div>
                    <h1 className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-gray-900 via-indigo-800 to-purple-800 dark:from-white dark:via-indigo-200 dark:to-purple-200 bg-clip-text text-transparent">
                      Create New Route
                    </h1>
                    <p className="text-lg text-gray-600 dark:text-gray-300 mt-1">
                      Set up a delivery route and assign a sales rep
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-10">
        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl border border-white/20 dark:border-gray-700/50 rounded-2xl shadow-xl p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-200 mb-2">Route Name</label>
                <div className="relative">
                  <input
                    type="text"
                    value={routeName}
                    onChange={(e) => setRouteName(e.target.value)}
                    placeholder="e.g., Central Addis Route"
                    className="w-full pl-4 pr-4 py-3 bg-gray-50/50 dark:bg-gray-700/50 border border-gray-200/50 dark:border-gray-600/50 rounded-xl focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-200 mb-2">Route Code (optional)</label>
                <input
                  type="text"
                  value={routeCode}
                  onChange={(e) => setRouteCode(e.target.value)}
                  placeholder="e.g., CAR-001"
                  className="w-full pl-4 pr-4 py-3 bg-gray-50/50 dark:bg-gray-700/50 border border-gray-200/50 dark:border-gray-600/50 rounded-xl focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-200 mb-2">Assign Sales Rep</label>
                <div className="relative">
                  <select
                    value={salesRepId}
                    onChange={(e) => setSalesRepId(e.target.value)}
                    className="w-full pl-4 pr-10 py-3 bg-gray-50/50 dark:bg-gray-700/50 border border-gray-200/50 dark:border-gray-600/50 rounded-xl focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                  >
                    <option value="">Select sales rep</option>
                    {salesReps.map(rep => (
                      <option key={rep.id} value={rep.id}>{rep.name} • {rep.status}</option>
                    ))}
                  </select>
                  <User className="h-4 w-4 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-200 mb-2">Route Date</label>
                <div className="relative">
                  <input
                    type="date"
                    value={routeDate}
                    onChange={(e) => setRouteDate(e.target.value)}
                    className="w-full pl-4 pr-10 py-3 bg-gray-50/50 dark:bg-gray-700/50 border border-gray-200/50 dark:border-gray-600/50 rounded-xl focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                  />
                  <Calendar className="h-4 w-4 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-200 mb-2">Planned Start</label>
                <div className="relative">
                  <input
                    type="time"
                    value={plannedStartTime}
                    onChange={(e) => setPlannedStartTime(e.target.value)}
                    className="w-full pl-4 pr-10 py-3 bg-gray-50/50 dark:bg-gray-700/50 border border-gray-200/50 dark:border-gray-600/50 rounded-xl focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                  />
                  <Clock className="h-4 w-4 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-200 mb-2">Planned End</label>
                <div className="relative">
                  <input
                    type="time"
                    value={plannedEndTime}
                    onChange={(e) => setPlannedEndTime(e.target.value)}
                    className="w-full pl-4 pr-10 py-3 bg-gray-50/50 dark:bg-gray-700/50 border border-gray-200/50 dark:border-gray-600/50 rounded-xl focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                  />
                  <Clock className="h-4 w-4 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-200 mb-2">Frequency</label>
                <select
                  value={frequency}
                  onChange={(e) => setFrequency(e.target.value as RouteType['frequency'])}
                  className="w-full pl-4 pr-4 py-3 bg-gray-50/50 dark:bg-gray-700/50 border border-gray-200/50 dark:border-gray-600/50 rounded-xl focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                >
                  <option value="daily">Daily</option>
                  <option value="weekly">Weekly</option>
                  <option value="bi_weekly">Bi-Weekly</option>
                  <option value="monthly">Monthly</option>
                </select>
              </div>
            </div>

            <div className="mt-8 flex items-center justify-between">
              <div className="text-sm text-gray-500 dark:text-gray-400 flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                Customers can be added later from Route Planning.
              </div>
              <button
                type="submit"
                disabled={!canSubmit || submitting}
                className={`inline-flex items-center px-5 py-3 text-sm font-semibold text-white rounded-xl shadow-lg transition-all duration-200 ${
                  canSubmit && !submitting
                    ? 'bg-gradient-to-r from-indigo-600 via-purple-700 to-pink-700 hover:from-indigo-700 hover:via-purple-800 hover:to-pink-800 hover:scale-105'
                    : 'bg-gray-400 cursor-not-allowed'
                }`}
              >
                {submitting ? (
                  <>
                    <Save className="h-4 w-4 mr-2 animate-pulse" /> Saving...
                  </>
                ) : (
                  <>
                    <PlusCircle className="h-4 w-4 mr-2" /> Create Route
                  </>
                )}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default NewRoute;
