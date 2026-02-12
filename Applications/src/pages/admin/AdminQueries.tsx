import { useState } from 'react';
import { useQueryStore } from '../../store/queryStore';
import { CustomerQuery } from '../../types';
import { Search, MessageSquare, Send, Clock, CheckCircle, AlertCircle } from 'lucide-react';

export function AdminQueries() {
  const { queries, updateQueryStatus } = useQueryStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [selectedQuery, setSelectedQuery] = useState<CustomerQuery | null>(null);
  const [response, setResponse] = useState('');

  const filteredQueries = queries.filter(query => {
    const matchesSearch = 
      query.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
      query.userName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      query.userEmail.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || query.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleRespond = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedQuery || !response.trim()) return;
    
    updateQueryStatus(selectedQuery.id, 'resolved', response);
    setResponse('');
    setSelectedQuery(null);
  };

  const handleStatusChange = (queryId: string, status: CustomerQuery['status']) => {
    updateQueryStatus(queryId, status);
  };

  const statusColors = {
    open: 'bg-yellow-100 text-yellow-700',
    'in-progress': 'bg-blue-100 text-blue-700',
    resolved: 'bg-green-100 text-green-700'
  };

  // Status icons for reference
  const _statusIcons = {
    open: AlertCircle,
    'in-progress': Clock,
    resolved: CheckCircle
  };
  void _statusIcons;

  return (
    <div className="p-6">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-800">Customer Queries</h1>
        <p className="text-gray-500">Handle customer inquiries and support requests</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">Open Queries</p>
              <p className="text-3xl font-bold text-yellow-600">
                {queries.filter(q => q.status === 'open').length}
              </p>
            </div>
            <div className="w-12 h-12 bg-yellow-100 rounded-xl flex items-center justify-center">
              <AlertCircle className="w-6 h-6 text-yellow-600" />
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">In Progress</p>
              <p className="text-3xl font-bold text-blue-600">
                {queries.filter(q => q.status === 'in-progress').length}
              </p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
              <Clock className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">Resolved</p>
              <p className="text-3xl font-bold text-green-600">
                {queries.filter(q => q.status === 'resolved').length}
              </p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-lg p-4 mb-6">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <input
              type="text"
              placeholder="Search queries..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
            />
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
          >
            <option value="all">All Status</option>
            <option value="open">Open</option>
            <option value="in-progress">In Progress</option>
            <option value="resolved">Resolved</option>
          </select>
        </div>
      </div>

      {/* Queries List */}
      <div className="space-y-4">
        {filteredQueries.map((query) => {
          return (
            <div key={query.id} className="bg-white rounded-xl shadow-lg overflow-hidden">
              <div className="p-6">
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-4">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-teal-600 rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">
                      {query.userName[0]}
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-800">{query.subject}</h3>
                      <p className="text-sm text-gray-500">
                        From: {query.userName} ({query.userEmail})
                      </p>
                      <p className="text-xs text-gray-400">
                        {new Date(query.createdAt).toLocaleString()}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <select
                      value={query.status}
                      onChange={(e) => handleStatusChange(query.id, e.target.value as CustomerQuery['status'])}
                      className={`px-3 py-1 rounded-full text-sm font-medium ${statusColors[query.status]}`}
                    >
                      <option value="open">Open</option>
                      <option value="in-progress">In Progress</option>
                      <option value="resolved">Resolved</option>
                    </select>
                  </div>
                </div>

                <div className="bg-gray-50 rounded-lg p-4 mb-4">
                  <p className="text-gray-700">{query.message}</p>
                </div>

                {query.response ? (
                  <div className="bg-cyan-50 rounded-lg p-4 border border-cyan-200">
                    <p className="text-sm font-medium text-cyan-800 mb-1">Response:</p>
                    <p className="text-gray-700">{query.response}</p>
                  </div>
                ) : (
                  <button
                    onClick={() => setSelectedQuery(query)}
                    className="flex items-center gap-2 px-4 py-2 bg-cyan-600 text-white rounded-lg hover:bg-cyan-700 transition"
                  >
                    <MessageSquare className="w-4 h-4" />
                    Respond
                  </button>
                )}
              </div>
            </div>
          );
        })}

        {filteredQueries.length === 0 && (
          <div className="text-center py-12 text-gray-500">
            <MessageSquare className="w-16 h-16 mx-auto mb-4 text-gray-300" />
            <p>No queries found matching your criteria</p>
          </div>
        )}
      </div>

      {/* Response Modal */}
      {selectedQuery && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-lg">
            <div className="p-6 border-b">
              <div className="flex justify-between items-start">
                <div>
                  <h2 className="text-xl font-bold text-gray-800">Respond to Query</h2>
                  <p className="text-gray-500">{selectedQuery.subject}</p>
                </div>
                <button
                  onClick={() => setSelectedQuery(null)}
                  className="text-gray-400 hover:text-gray-600 text-2xl"
                >
                  ×
                </button>
              </div>
            </div>
            <form onSubmit={handleRespond} className="p-6">
              <div className="bg-gray-50 rounded-lg p-4 mb-4">
                <p className="text-sm font-medium text-gray-500 mb-1">Original Message:</p>
                <p className="text-gray-700">{selectedQuery.message}</p>
              </div>
              
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">Your Response</label>
                <textarea
                  value={response}
                  onChange={(e) => setResponse(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
                  rows={4}
                  placeholder="Type your response here..."
                  required
                />
              </div>

              <div className="flex justify-end gap-4">
                <button
                  type="button"
                  onClick={() => setSelectedQuery(null)}
                  className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex items-center gap-2 px-4 py-2 bg-cyan-600 text-white rounded-lg hover:bg-cyan-700 transition"
                >
                  <Send className="w-4 h-4" />
                  Send Response
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
