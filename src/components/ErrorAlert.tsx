interface ErrorAlertProps {
  message: string;
}

export default function ErrorAlert({ message }: ErrorAlertProps) {
  return (
    <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded mt-4">
      <div className="flex items-center">
        <span className="text-red-500 text-xl mr-3">⚠️</span>
        <p className="text-sm text-red-700 font-medium">{message}</p>
      </div>
    </div>
  );
}