const SkeletonLoader = ({ type = 'food' }) => {
  if (type === 'food') {
    return (
      <div className="card-base animate-pulse">
        <div className="h-48 bg-gray-200 w-full"></div>
        <div className="p-4 space-y-3">
          <div className="h-5 bg-gray-200 rounded-md w-3/4"></div>
          <div className="h-4 bg-gray-200 rounded-md w-1/2"></div>
          <div className="flex justify-between items-center pt-2">
            <div className="h-6 bg-gray-200 rounded-md w-1/4"></div>
            <div className="h-10 w-10 bg-gray-200 rounded-full"></div>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'restaurant') {
    return (
      <div className="card-base animate-pulse">
        <div className="h-48 sm:h-56 bg-gray-200 w-full"></div>
        <div className="p-4 space-y-3">
          <div className="flex gap-2">
             <div className="h-6 bg-gray-200 rounded-md w-16"></div>
             <div className="h-6 bg-gray-200 rounded-md w-16"></div>
          </div>
          <div className="flex justify-between pt-2">
             <div className="h-4 bg-gray-200 rounded-md w-1/3"></div>
             <div className="h-4 bg-gray-200 rounded-md w-1/4"></div>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'cartItem') {
    return (
      <div className="flex items-center gap-4 py-4 animate-pulse">
        <div className="w-20 h-20 bg-gray-200 rounded-lg shrink-0"></div>
        <div className="flex-1 space-y-2">
          <div className="h-5 bg-gray-200 rounded-md w-1/2"></div>
          <div className="h-4 bg-gray-200 rounded-md w-1/3"></div>
          <div className="flex justify-between pt-2">
            <div className="h-8 bg-gray-200 rounded-lg w-24"></div>
            <div className="h-5 bg-gray-200 rounded-md w-12"></div>
          </div>
        </div>
      </div>
    );
  }

  // Default block
  return <div className="w-full h-32 bg-gray-200 rounded-xl animate-pulse"></div>;
};

export default SkeletonLoader;
