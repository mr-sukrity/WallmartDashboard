import React, { useState } from 'react';
import { Bell, AlertTriangle, Info, CheckCircle, X, Clock } from 'lucide-react';
import { notifications } from '../data/mockData';

const Notifications: React.FC = () => {
  const [filter, setFilter] = useState('all');
  const [notificationList, setNotificationList] = useState(notifications);

  const filteredNotifications = notificationList.filter(notification => {
    if (filter === 'all') return true;
    return notification.priority === filter;
  });

  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case 'urgent':
        return <AlertTriangle className="w-5 h-5 text-red-500" />;
      case 'moderate':
        return <Info className="w-5 h-5 text-yellow-500" />;
      case 'low':
        return <CheckCircle className="w-5 h-5 text-blue-500" />;
      default:
        return <Info className="w-5 h-5 text-gray-500" />;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent':
        return 'border-l-red-500 bg-red-50';
      case 'moderate':
        return 'border-l-yellow-500 bg-yellow-50';
      case 'low':
        return 'border-l-blue-500 bg-blue-50';
      default:
        return 'border-l-gray-500 bg-gray-50';
    }
  };

  const dismissNotification = (id: string) => {
    setNotificationList(prev => prev.filter(notification => notification.id !== id));
  };

  const urgentCount = notificationList.filter(n => n.priority === 'urgent').length;
  const moderateCount = notificationList.filter(n => n.priority === 'moderate').length;
  const lowCount = notificationList.filter(n => n.priority === 'low').length;

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Notifications</h1>
        <p className="text-gray-600">Stay updated with real-time alerts and system notifications</p>
      </div>

      {/* Notification Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Notifications</p>
              <p className="text-3xl font-bold text-gray-900">{notificationList.length}</p>
            </div>
            <Bell className="w-8 h-8 text-walmart-blue" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Urgent</p>
              <p className="text-3xl font-bold text-red-600">{urgentCount}</p>
            </div>
            <AlertTriangle className="w-8 h-8 text-red-500" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Moderate</p>
              <p className="text-3xl font-bold text-yellow-600">{moderateCount}</p>
            </div>
            <Info className="w-8 h-8 text-yellow-500" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Low Priority</p>
              <p className="text-3xl font-bold text-blue-600">{lowCount}</p>
            </div>
            <CheckCircle className="w-8 h-8 text-blue-500" />
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
        <div className="flex space-x-1">
          {['all', 'urgent', 'moderate', 'low'].map((priority) => (
            <button
              key={priority}
              onClick={() => setFilter(priority)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                filter === priority
                  ? 'bg-walmart-blue text-white'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              {priority.charAt(0).toUpperCase() + priority.slice(1)}
              {priority !== 'all' && (
                <span className="ml-2 px-2 py-1 text-xs bg-gray-200 rounded-full">
                  {priority === 'urgent' && urgentCount}
                  {priority === 'moderate' && moderateCount}
                  {priority === 'low' && lowCount}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Notifications List */}
      <div className="space-y-4">
        {filteredNotifications.length === 0 ? (
          <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-200 text-center">
            <Bell className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-500">No notifications to display</p>
          </div>
        ) : (
          filteredNotifications.map((notification) => (
            <div
              key={notification.id}
              className={`bg-white p-6 rounded-lg shadow-sm border-l-4 ${getPriorityColor(notification.priority)} hover:shadow-md transition-shadow`}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-3">
                  {getPriorityIcon(notification.priority)}
                  <div className="flex-1">
                    <p className="text-gray-900 font-medium">{notification.message}</p>
                    <div className="flex items-center mt-2 space-x-4">
                      <div className="flex items-center text-sm text-gray-500">
                        <Clock className="w-4 h-4 mr-1" />
                        {notification.timestamp}
                      </div>
                      <div className="text-sm text-gray-500">
                        Center: {notification.centerId}
                      </div>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        notification.priority === 'urgent' ? 'bg-red-100 text-red-800' :
                        notification.priority === 'moderate' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-blue-100 text-blue-800'
                      }`}>
                        {notification.priority.charAt(0).toUpperCase() + notification.priority.slice(1)}
                      </span>
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => dismissNotification(notification.id)}
                  className="text-gray-400 hover:text-gray-600 p-1 rounded transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Action Buttons */}
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
        <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-4">
          <button className="px-4 py-2 bg-walmart-blue text-white rounded-lg hover:bg-walmart-blue-dark transition-colors">
            Mark All as Read
          </button>
          <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
            Clear All Notifications
          </button>
          <button className="px-4 py-2 bg-walmart-yellow text-gray-900 rounded-lg hover:bg-yellow-400 transition-colors">
            Export Notifications
          </button>
        </div>
      </div>
    </div>
  );
};

export default Notifications;