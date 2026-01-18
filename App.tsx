import React, { useState } from 'react';
import { MOCK_HOUSES } from './services/mockData';
import { House } from './types';
import { BookSpread } from './components/BookSpread';
import { LayoutGrid, BookOpen, Search } from 'lucide-react';

const App = () => {
  const [selectedHouse, setSelectedHouse] = useState<House | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredHouses = MOCK_HOUSES.filter(h => 
    h.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    h.stats.style.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen font-sans text-gray-900">
      {selectedHouse ? (
        <BookSpread 
          house={selectedHouse} 
          onBack={() => setSelectedHouse(null)} 
        />
      ) : (
        <div className="min-h-screen flex flex-col">
          {/* Header */}
          <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="bg-stone-900 text-white p-2 rounded-sm">
                  <LayoutGrid size={24} />
                </div>
                <div>
                  <h1 className="text-xl font-bold font-serif tracking-wide text-stone-900">SDI DRAFTING</h1>
                  <p className="text-xs text-stone-500 uppercase tracking-widest">Master Catalog</p>
                </div>
              </div>
              
              <div className="flex items-center gap-4 bg-gray-100 px-4 py-2 rounded-full w-full max-w-md">
                <Search size={18} className="text-gray-400" />
                <input 
                  type="text" 
                  placeholder="Search by name or style (e.g. Modern)..." 
                  className="bg-transparent border-none outline-none text-sm w-full"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>

              <div className="hidden md:block text-sm text-stone-500 italic">
                {MOCK_HOUSES.length} Blueprints Available
              </div>
            </div>
          </header>

          {/* Catalog Grid */}
          <main className="flex-grow bg-gray-50 p-8">
            <div className="max-w-7xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                {filteredHouses.map((house) => (
                  <div 
                    key={house.id}
                    onClick={() => setSelectedHouse(house)}
                    className="group bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer border border-gray-100 flex flex-col"
                  >
                    {/* Image Container */}
                    <div className="aspect-[4/3] overflow-hidden relative">
                      <img 
                        src={house.images.exterior[0]} 
                        alt={house.name} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                        <span className="bg-white/90 text-stone-900 px-4 py-2 rounded-full font-serif text-sm flex items-center gap-2 backdrop-blur-sm">
                          <BookOpen size={16} /> Open Book
                        </span>
                      </div>
                      <div className="absolute bottom-2 right-2 bg-stone-900/80 text-white text-xs px-2 py-1 rounded">
                        {house.stats.sqFt} sq ft
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-5 flex-grow flex flex-col">
                      <div className="mb-2">
                        <span className="text-xs font-bold text-blue-600 uppercase tracking-wider">{house.stats.style}</span>
                      </div>
                      <h3 className="font-serif text-xl font-bold text-stone-800 mb-1 group-hover:text-stone-600 transition-colors">{house.name}</h3>
                      <div className="text-sm text-gray-500 mb-4">
                        {house.stats.bedrooms} Beds • {house.stats.bathrooms} Baths • {house.stats.floors} Story
                      </div>
                      
                      <div className="mt-auto pt-4 border-t border-gray-100 flex justify-between items-center text-xs text-gray-400">
                        <span>ID: {house.id}</span>
                        <span>{house.yearDrawn}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {filteredHouses.length === 0 && (
                <div className="text-center py-20">
                  <h3 className="text-xl text-gray-400 font-serif">No blueprints found matching your search.</h3>
                </div>
              )}
            </div>
          </main>

          <footer className="bg-stone-900 text-stone-400 py-12">
            <div className="max-w-7xl mx-auto px-8 text-center">
              <p className="font-serif italic mb-4">"Building dreams, one line at a time."</p>
              <p className="text-xs uppercase tracking-widest opacity-50">&copy; 2024 SDI Drafting. All Rights Reserved.</p>
            </div>
          </footer>
        </div>
      )}
    </div>
  );
};

export default App;