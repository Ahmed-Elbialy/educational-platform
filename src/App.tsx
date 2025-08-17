    <nav c   key={item.id}
          onClick={() => {
            setCurrentView(item.id);
            setSidebarOpen(false);
          }}
          className={`flex items-center w-full px-6 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors ${
            currentView === item.id ? 'bg-blue-50 text-blue-600 border-l-4 border-blue-600' : ''
          }`}
        >
          <item.icon className={`h-5 w-5 ${language === 'ar' ? 'ml-3' : 'mr-3'}`} />
          {item.label}
        </button>
      ))}
    </nav>

    <div className="absolute bottom-4 left-4 right-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white text-sm font-bold">
            {currentUser.name.charAt(0)}
          </div>
          <span className="text-sm text-gray-600 truncate">{currentUser.name}</span>
        </div>
        <button
          onClick={() => setLanguage(language === 'ar' ? 'en' : 'ar')}
          className="p-1 text-gray-400 hover:text-gray-600"
        >
          <Globe className="h-4 w-4" />
        </button>
      </div>
    </div>
  </div>

  {/* Main content */}
  <div className="flex-1 flex flex-col overflow-hidden">
    {/* Top bar */}
    <header className="bg-white shadow-sm border-b h-16 flex items-center justify-between px-4">
      <button
        onClick={() => setSidebarOpen(true)}
        className="lg:hidden"
      >
        <Menu className="h-6 w-6" />
      </button>
      
      <div className="flex items-center space-x-4">
        <button className="p-2 text-gray-400 hover:text-gray-600 relative">
          <Bell className="h-5 w-5" />
          <span className="absolute top-1 right-1 h-2 w-2 bg-red-500 rounded-full"></span>
        </button>
        <AIAssistant language={language} />
      </div>
    </header>

    {/* Page content */}
    <main className="flex-1 overflow-auto p-6">
      {renderCurrentView()}
    </main>
  </div>lassName="mt-8">
      {menuItems.map((item) => (
        <button
       
</div>