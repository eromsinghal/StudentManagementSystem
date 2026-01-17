import { useState, useCallback } from 'react';

const useConfirmToast = () => {
  const [confirmToasts, setConfirmToasts] = useState([]);

  const showConfirm = useCallback((message, onConfirm, onCancel) => {
    const id = Date.now();
    const toast = { id, message, onConfirm, onCancel };
    
    setConfirmToasts((prev) => [...prev, toast]);

    return id;
  }, []);

  const handleConfirm = useCallback((id, toast) => {
    toast.onConfirm?.();
    setConfirmToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const handleCancel = useCallback((id, toast) => {
    toast.onCancel?.();
    setConfirmToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  return {
    showConfirm,
    confirmToasts,
    handleConfirm,
    handleCancel,
    setConfirmToasts,
  };
};

export const ConfirmToastContainer = ({ confirmToasts, handleConfirm, handleCancel }) => {
  return (
    <div className="fixed top-4 right-4 z-50 space-y-2">
      {confirmToasts.map((toast) => (
        <div
          key={toast.id}
          className="bg-white rounded-lg shadow-lg p-4 max-w-sm border-l-4 border-yellow-500 animate-slide-in-right"
        >
          <div className="mb-3">
            <p className="text-gray-800 font-medium">{toast.message}</p>
          </div>
          <div className="flex gap-2 justify-end">
            <button
              onClick={() => handleCancel(toast.id, toast)}
              className="px-3 py-2 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={() => handleConfirm(toast.id, toast)}
              className="px-3 py-2 text-sm font-medium text-white bg-red-600 hover:bg-red-700 rounded transition-colors"
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default useConfirmToast;
