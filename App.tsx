import React, { useState, useCallback } from 'react';
import { UserRole, User } from './types';
import AdminDashboard from './components/AdminDashboard';
import TeacherDashboard from './components/TeacherDashboard';
import StudentDashboard from './components/StudentDashboard';
import LoginPage from './components/LoginPage';
import { useAuth, AuthProvider } from './auth/useAuth';

const App: React.FC = () => {
  const { currentUser, logout } = useAuth();

  const renderDashboard = useCallback(() => {
    if (!currentUser) return null;

    switch (currentUser.role) {
      case UserRole.Admin:
        return <AdminDashboard />;
      case UserRole.Teacher:
        return <TeacherDashboard user={currentUser} />;
      case UserRole.Student:
        return <StudentDashboard user={currentUser} />;
      default:
        return <div>Invalid user role.</div>;
    }
  }, [currentUser]);

  if (!currentUser) {
    return <LoginPage />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-md p-4">
        <div className="container mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-800">College Dashboard</h1>
          <div className="flex items-center gap-4">
            <span className="text-gray-700 font-medium">Welcome, {currentUser.name}</span>
            <button
              onClick={logout}
              className="px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-lg hover:bg-red-700 transition-colors"
            >
              Logout
            </button>
          </div>
        </div>
      </header>
      <main className="container mx-auto p-4 md:p-6">
        {renderDashboard()}
      </main>
    </div>
  );
};

const AppWrapper: React.FC = () => {
    return (
        <AuthProvider>
            <App />
        </AuthProvider>
    )
}


export default AppWrapper;