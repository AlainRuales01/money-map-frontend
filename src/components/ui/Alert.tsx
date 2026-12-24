import { createPortal } from "react-dom";
import type { AlertType } from "@/components/context/AlertContext";

export interface AlertProps {
  message: string;
  type: AlertType;
  details?: string[];
  onClose: () => void;
}

export const Alert = ({ message, type, details, onClose }: AlertProps) => {
  const bgColors: Record<AlertType, string> = {
    success: 'bg-green-500',
    error: 'bg-red-500',
    info: 'bg-blue-500'
  };

  return createPortal(
    <div className={`fixed top-4 right-4 z-50 text-white p-4 rounded shadow-lg flex items-start justify-between min-w-[300px] max-w-[30%] ${bgColors[type]}`}>
      <div>
        <span>{message}</span>
        {details && details.length > 0 && (
          <ul className="mt-2 list-disc list-inside space-y-1">
            {details.map((detail, index) => (
              <li key={index} className="text-sm">
                {detail}
              </li>
            ))}
          </ul>
        )}
      </div>
      <button onClick={onClose} className="ml-4 font-bold hover:opacity-80 shrink-0">
        ✕
      </button>
    </div>,
    document.body
  );
};