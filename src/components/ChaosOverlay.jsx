import React from 'react';
import { AlertTriangle, X } from 'lucide-react';

export default function ChaosOverlay({ chaosState, onClose }) {
  if (!chaosState) return null;

  // 4-Second Screen Freeze
  if (chaosState.type === 'freeze') {
    return (
      <div className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex flex-col items-center justify-center text-white select-none cursor-wait">
        <div className="w-14 h-14 border-4 border-cyan-400 border-t-pink-500 rounded-full animate-spin mb-4" />
        <p className="font-mono text-lg font-bold tracking-wider text-cyan-300">
          INCURSION FREEZE: SYSTEM DESYNC
        </p>
        <p className="font-mono text-xs text-slate-300 mt-1">
          Screen locked for 4 seconds...
        </p>
      </div>
    );
  }

  // Cat Meme Modal
  if (chaosState.type === 'cat') {
    return (
      <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4">
        <div className="bg-slate-900 border-2 border-pink-500 rounded-2xl max-w-md w-full p-6 text-white shadow-[0_0_30px_rgba(247,37,133,0.4)] relative">
          <button
            onClick={onClose}
            className="absolute top-3 right-3 text-slate-400 hover:text-white cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="text-center space-y-3">
            <div className="text-6xl">😿💻</div>
            <h3 className="text-xl font-extrabold text-pink-400 font-mono">
              MEOW-WAREHOUSE EXCEPTION
            </h3>
            <p className="text-sm text-slate-300">
              “I knocked your inventory database off the table.”
            </p>
            <div className="exposed-html text-xs">
              {'<cat-meme status="418_IM_A_TEAPOT" />'}
            </div>
            <div>
              <button
                onClick={onClose}
                className="mt-2 px-5 py-2 rounded-lg bg-pink-600 hover:bg-pink-700 text-xs font-bold cursor-pointer"
              >
                Dismiss Incursion
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 404 Incursion Modal (also opens a new tab)
  if (chaosState.type === '404') {
    return (
      <div className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4">
        <div className="bg-slate-950 border-2 border-cyan-400 rounded-2xl max-w-md w-full p-6 text-white shadow-[0_0_30px_rgba(0,245,212,0.4)] relative">
          <button
            onClick={onClose}
            className="absolute top-3 right-3 text-slate-400 hover:text-white cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="flex flex-col items-center text-center space-y-3">
            <AlertTriangle className="w-12 h-12 text-amber-400" />
            <h3 className="text-2xl font-extrabold font-mono text-cyan-400">ERROR 404</h3>
            <p className="text-xs text-slate-300 font-mono">
              Route collided between /pitor/checkout and /wms/bin-404.
            </p>
            <button
              onClick={onClose}
              className="px-5 py-2 rounded-lg bg-cyan-500 text-slate-950 font-bold text-xs cursor-pointer"
            >
              Return to Merged Reality
            </button>
          </div>
        </div>
      </div>
    );
  }

  return null;
}
