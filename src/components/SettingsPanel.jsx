import React from 'react';

function SettingsPanel({
    isOpen,
    onClose,
    darkMode,
    setDarkMode,
    fontSize,
    setFontSize,
}) {
    if (!isOpen) return null;

    return (
        <>
            {/* Overlay */}
            <div
                className="fixed inset-0 bg-black/40 z-40"
                onClick={onClose}
            />

            {/* Panel */}
            <div
                className={`fixed right-0 top-0 h-full w-[76vw] z-50 shadow-lg p-4 transition-colors duration-300 ${darkMode
                    ? "bg-zinc-800 text-white"
                    : "bg-white text-black"
                    }`}
            >
                <h2 className="text-xl font-bold mb-6">
                    Settings
                </h2>

                <div className="space-y-6">
                    {/* Dark Mode */}
                    <div>
                        <p className="font-medium mb-2">
                            Dark Mode
                        </p>

                        <button
                            onClick={() => setDarkMode(!darkMode)}
                            className={`px-4 py-2 rounded-lg border transition-colors ${darkMode
                                ? "bg-zinc-700 border-zinc-600 hover:bg-zinc-600"
                                : "bg-gray-100 border-gray-300 hover:bg-gray-200"
                                }`}
                        >
                            {darkMode ? "Light Mode" : "Dark Mode"}
                        </button>
                    </div>

                    {/* Font Size */}
                    <div>
                        <p className="font-medium mb-2">
                            Font Size
                        </p>

                        <div className="flex gap-3">
                            <button onClick={() =>
                                setFontSize((prev) => Math.max(prev - 2, 16))
                            }
                                className={`px-4 py-2 rounded-lg border transition-colors ${darkMode
                                    ? "bg-zinc-700 border-zinc-600 hover:bg-zinc-600"
                                    : "bg-gray-100 border-gray-300 hover:bg-gray-200"
                                    }`}
                            >
                                A-
                            </button>

                            <button onClick={() =>
                                setFontSize((prev) => Math.min(prev + 2, 40))
                            }
                                className={`px-4 py-2 rounded-lg border transition-colors ${darkMode
                                    ? "bg-zinc-700 border-zinc-600 hover:bg-zinc-600"
                                    : "bg-gray-100 border-gray-300 hover:bg-gray-200"
                                    }`}
                            >
                                A+
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

export default SettingsPanel;