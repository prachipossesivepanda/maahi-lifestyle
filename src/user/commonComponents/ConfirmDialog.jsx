import React from "react";

const ConfirmDialog = ({
  open,
  title = "Remove product from Wishlist, are you sure?",
  cancelText = "CANCEL",
  confirmText = "YES, REMOVE",
  onCancel,
  onConfirm,
}) => {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/40" onClick={onCancel} />
      <div className="relative bg-white rounded-md shadow-xl w-[520px] max-w-[92vw] p-6">
        <div className="text-center text-gray-900 font-medium mb-6">
          {title}
        </div>
        <div className="flex items-center justify-center gap-6">
          <button
            onClick={onCancel}
            className="px-8 py-3 border border-gray-900 text-gray-900 rounded-sm hover:bg-gray-50"
          >
            {cancelText}
          </button>
          <button
            onClick={onConfirm}
            className="px-8 py-3 bg-black text-white rounded-sm hover:bg-gray-800"
          >
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmDialog;










