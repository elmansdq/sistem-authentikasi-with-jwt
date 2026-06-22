import { FaCheckCircle, FaTimesCircle } from "react-icons/fa";

interface AlertProps {
  type: "success" | "error";
  message: string;
  onClose: () => void;
}

export default function Alert({ type, message, onClose }: AlertProps) {
  const isSuccess = type === "success";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* BACKDROP */}
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* MODAL */}
      <div
        className="relative w-[90%] max-w-md rounded-2xl bg-white p-6 shadow-2xl animate-popup"
      >
        <div className="flex flex-col items-center text-center gap-3">
          {/* ICON */}
          <div
            className={`flex h-14 w-14 items-center justify-center rounded-full
            ${isSuccess ? "bg-green-100" : "bg-red-100"}`}
          >
            {isSuccess ? (
              <FaCheckCircle className="text-3xl text-green-500" />
            ) : (
              <FaTimesCircle className="text-3xl text-red-500" />
            )}
          </div>

          {/* TITLE */}
          <h2 className="text-lg font-semibold text-gray-800">
            {isSuccess ? "Success!" : "Error!"}
          </h2>

          {/* MESSAGE */}
          <p className="text-sm text-gray-500">{message}</p>

          {/* BUTTON */}
          <button
            onClick={onClose}
            className={`mt-4 w-full rounded-xl py-2 text-white font-medium
            ${isSuccess ? "bg-green-500 hover:bg-green-600" : "bg-red-500 hover:bg-red-600"}`}
          >
            Dismiss
          </button>
        </div>
      </div>
    </div>
  );
}