import React from 'react';

const AppShell = ({ children }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-500 via-blue-500 to-indigo-600">
      <div className="min-h-screen bg-white bg-opacity-95 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto min-h-screen flex flex-col">
          {children}
        </div>
      </div>
    </div>
  );
};

export default AppShell;