// app/components/FunZoneSection.jsx
"use client";

import React from 'react';
// import { useApp } from '@/context/AppContext'; // For points and badges state
import Button from '@/app/components/ui/Button';

// Game function placeholders (original logic is in script.js and needs to be refactored)
const playTargetGame = () => console.log('Playing Target Practice...');
const playMemoryGame = () => console.log('Playing Memory Match...');
const playColorGame = () => console.log('Playing Color Mixer...');
const playSnakeGame = () => console.log('Playing Snake Game...');
const playMathGame = () => console.log('Playing Math Quiz...');

export default function FunZoneSection() {
    // const { points, badges } = useApp(); // Uncomment when integrated
    
    // Placeholder data for now
    const points = 150; 
    const badges = [
        { id: 1, name: 'First Event', icon: '🎉', earned: true },
        { id: 2, name: 'Shopping Pro', icon: '🛍️', earned: true },
        { id: 3, name: 'Game Master', icon: '🎮', earned: false },
        { id: 4, name: 'Memory Keeper', icon: '📸', earned: false },
        { id: 5, name: 'Review Writer', icon: '✍️', earned: false }
    ];

    const renderBadges = () => {
        return (
            // Equivalent to .badges-grid
            <div className="grid grid-cols-4 sm:grid-cols-6 lg:grid-cols-8 gap-4">
                {badges.map(badge => (
                    <div 
                        key={badge.id} 
                        title={badge.name}
                        // Equivalent to .badge and .earned/.locked
                        className={`
                            relative w-16 h-16 sm:w-20 sm:h-20 flex items-center justify-center rounded-full text-3xl sm:text-4xl 
                            mx-auto transition-all duration-300 transform 
                            ${badge.earned 
                                ? 'bg-gradient-to-r from-yellow-400 to-pink-400 text-white shadow-xl animate-pulse-slow hover:scale-110' 
                                : 'bg-gray-300 text-gray-500 opacity-60 hover:scale-105'
                            }
                        `}
                    >
                        {badge.icon}
                    </div>
                ))}
            </div>
        );
    };

    return (
        // Equivalent to .funzone-content
        <div className="bg-white rounded-2xl p-6 md:p-8 shadow-2xl space-y-8">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <h2 className="text-2xl font-fredoka text-gray-800 flex items-center gap-2">
                    <i className=""></i> Fun Zone 
                </h2>
                {/* Equivalent to .points-display */}
                <div className="flex items-center gap-2 bg-gradient-to-r from-yellow-400 to-pink-400 text-white py-2 px-4 rounded-full font-bold shadow-md">
                    <span className="text-sm">Points:</span>
                    <span className="text-xl" id="pointsValue">{points}</span>
                    <i className="fas fa-star"></i>
                </div>
            </div>

            {/* Equivalent to .games-grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6">
                {/* Game Card - Target Practice */}
                <div className="flex flex-col items-center p-4 bg-gradient-to-br from-indigo-500 to-purple-600 text-white rounded-2xl text-center shadow-lg transition duration-300 hover:scale-[1.02] hover:shadow-xl hover:shadow-purple-500/30">
                    <div className="text-4xl mb-2">🎯</div>
                    <h3 className="font-fredoka text-lg">Target Practice</h3>
                    <p className="text-xs text-indigo-100 mb-3">Click the targets to earn points!</p>
                    <Button 
                        className="mt-auto w-full py-2 px-4 rounded-full font-semibold bg-white/20 border-2 border-white/30 text-white transition hover:bg-white/30" 
                        onClick={playTargetGame}
                    >
                        Play Now
                    </Button>
                </div>
                
                {/* Game Card - Memory Match */}
                <div className="flex flex-col items-center p-4 bg-gradient-to-br from-pink-500 to-red-500 text-white rounded-2xl text-center shadow-lg transition duration-300 hover:scale-[1.02] hover:shadow-xl hover:shadow-red-500/30">
                    <div className="text-4xl mb-2">🧩</div>
                    <h3 className="font-fredoka text-lg">Memory Match</h3>
                    <p className="text-xs text-pink-100 mb-3">Find matching pairs of cards!</p>
                    <Button 
                        className="mt-auto w-full py-2 px-4 rounded-full font-semibold bg-white/20 border-2 border-white/30 text-white transition hover:bg-white/30" 
                        onClick={playMemoryGame}
                    >
                        Play Now
                    </Button>
                </div>

                {/* Game Card - Color Mixer */}
                <div className="flex flex-col items-center p-4 bg-gradient-to-br from-yellow-500 to-orange-500 text-white rounded-2xl text-center shadow-lg transition duration-300 hover:scale-[1.02] hover:shadow-xl hover:shadow-orange-500/30">
                    <div className="text-4xl mb-2">🎨</div>
                    <h3 className="font-fredoka text-lg">Color Mixer</h3>
                    <p className="text-xs text-yellow-100 mb-3">Mix colors to create new ones!</p>
                    <Button 
                        className="mt-auto w-full py-2 px-4 rounded-full font-semibold bg-white/20 border-2 border-white/30 text-white transition hover:bg-white/30" 
                        onClick={playColorGame}
                    >
                        Play Now
                    </Button>
                </div>
                
                {/* Game Card - Snake Game */}
                <div className="flex flex-col items-center p-4 bg-gradient-to-br from-teal-500 to-cyan-500 text-white rounded-2xl text-center shadow-lg transition duration-300 hover:scale-[1.02] hover:shadow-xl hover:shadow-teal-500/30">
                    <div className="text-4xl mb-2">🐍</div>
                    <h3 className="font-fredoka text-lg">Snake Game</h3>
                    <p className="text-xs text-teal-100 mb-3">Guide the snake to eat food!</p>
                    <Button 
                        className="mt-auto w-full py-2 px-4 rounded-full font-semibold bg-white/20 border-2 border-white/30 text-white transition hover:bg-white/30" 
                        onClick={playSnakeGame}
                    >
                        Play Now
                    </Button>
                </div>
                
                {/* Game Card - Math Quiz */}
                <div className="flex flex-col items-center p-4 bg-gradient-to-br from-blue-500 to-indigo-500 text-white rounded-2xl text-center shadow-lg transition duration-300 hover:scale-[1.02] hover:shadow-xl hover:shadow-blue-500/30">
                    <div className="text-4xl mb-2">🧮</div>
                    <h3 className="font-fredoka text-lg">Math Quiz</h3>
                    <p className="text-xs text-blue-100 mb-3">Solve math problems quickly!</p>
                    <Button 
                        className="mt-auto w-full py-2 px-4 rounded-full font-semibold bg-white/20 border-2 border-white/30 text-white transition hover:bg-white/30" 
                        onClick={playMathGame}
                    >
                        Play Now
                    </Button>
                </div>
            </div>

            <div className="space-y-4">
                <h3 className="font-fredoka text-xl text-gray-800 flex items-center gap-2">
                    <i className="fas fa-trophy text-yellow-500"></i> Your Badges
                </h3>
                {renderBadges()}
            </div>
        </div>
    );
}