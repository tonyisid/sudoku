interface ControlsProps {
  onNewGame: () => void;
  onErase: () => void;
  notesMode: boolean;
  onToggleNotes: () => void;
}

export default function Controls({
  onNewGame,
  onErase,
  notesMode,
  onToggleNotes,
}: ControlsProps) {
  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h3 className="text-lg font-semibold mb-4">Controls</h3>

      <div className="space-y-3">
        <button
          onClick={onNewGame}
          className="w-full py-3 px-4 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 transition"
        >
          New Game
        </button>

        <button
          onClick={onErase}
          className="w-full py-3 px-4 bg-gray-200 text-gray-700 rounded-lg font-medium hover:bg-gray-300 transition"
        >
          Erase
        </button>

        <button
          onClick={onToggleNotes}
          className={`w-full py-3 px-4 rounded-lg font-medium transition ${
            notesMode
              ? 'bg-yellow-500 text-white hover:bg-yellow-600'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          {notesMode ? '✏️ Notes ON' : '✏️ Notes OFF'}
        </button>
      </div>
    </div>
  );
}
