interface NumberPadProps {
  onNumberInput: (num: number) => void;
}

export default function NumberPad({ onNumberInput }: NumberPadProps) {
  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h3 className="text-lg font-semibold mb-4">Number Pad</h3>

      <div className="grid grid-cols-3 gap-3">
        {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
          <button
            key={num}
            onClick={() => onNumberInput(num)}
            className="aspect-square bg-indigo-100 text-indigo-700 rounded-lg text-2xl font-bold hover:bg-indigo-200 transition"
          >
            {num}
          </button>
        ))}
      </div>
    </div>
  );
}
