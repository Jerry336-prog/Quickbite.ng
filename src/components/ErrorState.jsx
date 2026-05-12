import { AlertTriangle } from 'lucide-react';

const ErrorState = ({ 
  title = "Something went wrong", 
  message = "We couldn't load this content. Please try again later.",
  onRetry
}) => {
  return (
    <div className="flex flex-col items-center justify-center py-12 px-4 text-center bg-red-50 rounded-2xl border border-red-100">
      <AlertTriangle className="w-12 h-12 text-red-400 mb-4" />
      <h3 className="text-lg font-bold text-red-900 mb-2">{title}</h3>
      <p className="text-red-700 max-w-sm mb-6 text-sm">{message}</p>
      
      {onRetry && (
        <button 
          onClick={onRetry}
          className="bg-red-100 hover:bg-red-200 text-red-700 px-6 py-2 rounded-lg font-medium transition-colors text-sm"
        >
          Try Again
        </button>
      )}
    </div>
  );
};

export default ErrorState;
