import { FileQuestion, ShoppingCart, SearchX } from 'lucide-react';
import { Link } from 'react-router-dom';

const EmptyState = ({ 
  title = "Nothing to see here", 
  description = "There are no items to display at this time.",
  icon = 'default',
  actionText,
  actionLink = "/"
}) => {
  
  const getIcon = () => {
    switch(icon) {
      case 'cart': return <ShoppingCart className="w-16 h-16 text-gray-300" />;
      case 'search': return <SearchX className="w-16 h-16 text-gray-300" />;
      default: return <FileQuestion className="w-16 h-16 text-gray-300" />;
    }
  };

  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
      <div className="bg-gray-50 p-6 rounded-full mb-6">
        {getIcon()}
      </div>
      <h3 className="text-xl font-bold text-gray-900 mb-2">{title}</h3>
      <p className="text-gray-500 max-w-sm mb-8">{description}</p>
      
      {actionText && (
        <Link to={actionLink} className="btn-primary">
          {actionText}
        </Link>
      )}
    </div>
  );
};

export default EmptyState;
