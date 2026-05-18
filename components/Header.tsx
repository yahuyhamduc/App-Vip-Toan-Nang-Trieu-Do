
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-slate-900/70 backdrop-blur-sm sticky top-0 z-10 p-4 sm:p-6 border-b border-slate-700">
      <div className="flex justify-between items-center max-w-7xl mx-auto">
        <div>
          <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-500 to-cyan-400 bg-clip-text text-transparent">APP VIP TOÀN NĂNG TRIỆU ĐÔ</h1>
          <p className="text-sm text-slate-400">Làm chủ tương lai</p>
        </div>
        <a
          href="https://zalo.me/g/zzmdix791"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-gradient-to-r from-purple-500 to-cyan-400 text-white px-4 py-2 rounded-lg font-semibold hover:from-purple-600 hover:to-cyan-500 transition-all shadow-lg text-sm sm:text-base"
        >
          Tham gia nhóm Zalo
        </a>
      </div>
    </header>
  );
};

export default Header;
