import React, { useEffect, useRef } from "react";
import { X, Search } from "lucide-react";

const Chip = ({ text, onRemove }) => (
  <span className="inline-flex items-center gap-2 text-sm bg-gray-200 text-gray-800 px-3 py-1 rounded">
    {onRemove && (
      <button onClick={onRemove} className="text-gray-600 hover:text-gray-900">×</button>
    )}
    {text}
  </span>
);

const Section = ({ title, items }) => (
  <div className="mt-5">
    <div className="text-sm font-medium text-gray-700 mb-3 flex items-center gap-2">
      <span>{title}</span>
    </div>
    <div className="flex flex-wrap gap-3">
      {items.map((t, i) => (
        <Chip key={`${t}-${i}`} text={t} />
      ))}
    </div>
  </div>
);

const SearchOverlay = ({ open, onClose }) => {
  const inputRef = useRef(null);

  useEffect(() => {
    if (open) {
      const id = setTimeout(() => inputRef.current?.focus(), 50);
      return () => clearTimeout(id);
    }
  }, [open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[100]">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <div className="relative mx-auto mt-10 bg-white w-[616px] max-w-[92vw] rounded shadow-xl p-5 overflow-y-auto" style={{height: 825}}>
        <div className="flex items-center justify-between mb-4">
          <div className="text-sm font-semibold text-gray-900">SEARCH</div>
          <button onClick={onClose} aria-label="Close" className="text-gray-600 hover:text-gray-900">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="mb-5">
          <div className="flex items-center gap-2 border border-gray-300 rounded px-3">
            <Search className="w-4 h-4 text-gray-500" />
            <input ref={inputRef} placeholder="Search For Office Wears" className="w-full h-10 outline-none text-sm" />
          </div>
        </div>

        <Section title="Recent Searches" items={["Sarees on Discount", "Chiffon Sarees", "Bengali Sarees", "Bengali Sarees", "Lehengas", "Handloom Sarees", "Palazzos", "Palazzos"]} />
        <Section title="Trending Searches" items={["Sarees on Discount", "Chiffon Sarees", "Bengali Sarees", "Bengali Sarees", "Lehengas", "Handloom Sarees", "Palazzos", "Palazzos"]} />
        <Section title="Top Viewed Products" items={["Sarees on Discount", "Chiffon Sarees", "Bengali Sarees", "Bengali Sarees", "Lehengas", "Handloom Sarees", "Palazzos", "Palazzos"]} />
      </div>
    </div>
  );
};

export default SearchOverlay;










