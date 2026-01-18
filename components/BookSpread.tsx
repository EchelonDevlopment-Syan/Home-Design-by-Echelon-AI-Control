import React, { useState, useEffect } from 'react';
import { House, RoomType } from '../types';
import { BlueprintView } from './BlueprintView';
import { generateBookDescription } from '../services/geminiService';
import { Maximize2, Minimize2, Sparkles, ChevronLeft } from 'lucide-react';

interface BookSpreadProps {
  house: House;
  onBack: () => void;
}

export const BookSpread: React.FC<BookSpreadProps> = ({ house, onBack }) => {
  const [description, setDescription] = useState<string>('');
  const [loadingDesc, setLoadingDesc] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    // Generate AI description on mount if not present
    if (!house.description) {
      handleGenerateDescription();
    } else {
      setDescription(house.description);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [house.id]);

  const handleGenerateDescription = async () => {
    setLoadingDesc(true);
    const desc = await generateBookDescription(house);
    setDescription(desc);
    setLoadingDesc(false);
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch((e) => {
        console.error(`Error attempting to enable fullscreen mode: ${e.message} (${e.name})`);
      });
      setIsFullscreen(true);
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
        setIsFullscreen(false);
      }
    }
  };

  return (
    <div className={`flex flex-col h-screen ${isFullscreen ? 'bg-black p-0' : 'bg-stone-200 p-4'}`}>
      
      {/* Toolbar */}
      {!isFullscreen && (
        <div className="flex justify-between items-center mb-4 px-4">
          <button onClick={onBack} className="flex items-center text-stone-700 hover:text-stone-900 font-serif italic">
            <ChevronLeft className="mr-2" size={20} /> Back to Catalog
          </button>
          <div className="flex gap-4">
            <button 
              onClick={handleGenerateDescription}
              disabled={loadingDesc}
              className="flex items-center px-4 py-2 bg-stone-800 text-white rounded-md text-sm hover:bg-stone-700 transition"
            >
              <Sparkles size={16} className="mr-2 text-yellow-400" />
              {loadingDesc ? 'Writing...' : 'Regenerate Caption'}
            </button>
            <button onClick={toggleFullscreen} className="p-2 text-stone-600 hover:text-stone-900">
              <Maximize2 size={24} />
            </button>
          </div>
        </div>
      )}

      {/* The Book Container */}
      <div className={`flex-grow flex justify-center items-center overflow-auto ${isFullscreen ? 'p-8' : ''}`}>
        <div className="relative shadow-2xl transition-all duration-500 ease-in-out bg-white flex flex-col md:flex-row w-full max-w-[170vh] aspect-[17/11] border-l-8 border-stone-300">
          
          {/* Central Spine Gradient */}
          <div className="absolute left-1/2 top-0 bottom-0 w-8 -ml-4 bg-gradient-to-r from-transparent via-stone-200 to-transparent z-10 pointer-events-none opacity-50 hidden md:block"></div>

          {/* LEFT PAGE: Blueprint & Data */}
          <div className="flex-1 p-8 md:p-12 flex flex-col relative border-r border-stone-100 bg-[#fdfbf7]">
            <div className="flex justify-between items-baseline border-b-2 border-stone-800 pb-4 mb-6">
              <h1 className="font-serif text-3xl md:text-4xl text-stone-900 font-bold tracking-tight">{house.name}</h1>
              <span className="font-mono text-stone-500">#{house.id.replace('h-','')}</span>
            </div>

            {/* Blueprint Area */}
            <div className="flex-grow relative mb-8 min-h-[300px] shadow-sm border border-stone-200 bg-white">
              <BlueprintView rooms={house.rooms} width={house.stats.width} depth={house.stats.depth} />
              
              {/* Legend overlay */}
              <div className="absolute bottom-2 left-2 bg-white/90 p-2 text-xs border border-stone-200 shadow-sm rounded">
                <div className="font-bold mb-1">Room Key</div>
                <div className="flex items-center gap-2 mb-1"><div className="w-3 h-3 bg-blue-100 border border-blue-600"></div> Bedroom</div>
                <div className="flex items-center gap-2 mb-1"><div className="w-3 h-3 bg-green-100 border border-green-600"></div> Bathroom</div>
                <div className="flex items-center gap-2"><div className="w-3 h-3 bg-orange-100 border border-orange-600"></div> Living Area</div>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-x-8 gap-y-4 font-sans text-sm text-stone-700">
              <div className="flex justify-between border-b border-stone-300 pb-1">
                <span className="font-bold">Total Area</span>
                <span>{house.stats.sqFt} Sq. Ft.</span>
              </div>
              <div className="flex justify-between border-b border-stone-300 pb-1">
                <span className="font-bold">Bedrooms</span>
                <span>{house.stats.bedrooms}</span>
              </div>
              <div className="flex justify-between border-b border-stone-300 pb-1">
                <span className="font-bold">Bathrooms</span>
                <span>{house.stats.bathrooms}</span>
              </div>
              <div className="flex justify-between border-b border-stone-300 pb-1">
                <span className="font-bold">Stories</span>
                <span>{house.stats.floors}</span>
              </div>
              <div className="flex justify-between border-b border-stone-300 pb-1">
                <span className="font-bold">Style</span>
                <span>{house.stats.style}</span>
              </div>
              <div className="flex justify-between border-b border-stone-300 pb-1">
                <span className="font-bold">Year</span>
                <span>{house.yearDrawn}</span>
              </div>
            </div>

            {/* Page Number Left */}
            <div className="absolute bottom-4 left-6 text-stone-400 font-serif text-sm">
              Page {parseInt(house.id.split('-')[1]) * 2 - 2}
            </div>
          </div>

          {/* RIGHT PAGE: Visuals */}
          <div className="flex-1 p-0 flex flex-col relative bg-white overflow-hidden">
             
             {/* Main Exterior Shot */}
             <div className="h-3/5 w-full relative">
                <img 
                  src={house.images.exterior[0]} 
                  alt="Exterior View" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-0 right-0 bg-stone-900 text-white px-4 py-2 font-serif text-sm tracking-widest uppercase">
                  Exterior Elevation
                </div>
             </div>

             <div className="h-2/5 flex border-t-4 border-white">
                <div className="w-1/2 relative border-r-4 border-white">
                  <img 
                    src={house.images.render3d} 
                    alt="3D Render" 
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute bottom-0 left-0 bg-stone-900/80 text-white px-3 py-1 text-xs">
                    3D Visualization
                  </div>
                </div>
                <div className="w-1/2 p-6 flex items-center justify-center bg-stone-50">
                  <div className="text-center">
                    <div className="w-12 h-1 bg-stone-800 mb-4 mx-auto"></div>
                    <p className="font-serif text-stone-600 leading-relaxed italic text-sm md:text-base">
                      "{loadingDesc ? 'Analyzing architectural features...' : description}"
                    </p>
                  </div>
                </div>
             </div>

             {/* Page Number Right */}
             <div className="absolute bottom-4 right-6 text-stone-400 font-serif text-sm">
              Page {parseInt(house.id.split('-')[1]) * 2 - 1}
            </div>
          </div>

        </div>
      </div>
      
      {isFullscreen && (
        <button 
          onClick={toggleFullscreen} 
          className="absolute top-4 right-4 bg-white/20 hover:bg-white/40 p-2 rounded-full text-white backdrop-blur-sm transition"
        >
          <Minimize2 />
        </button>
      )}
    </div>
  );
};