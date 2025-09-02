import ListItem from "./ListItem";

const ItemList = ({ items, loading, error, onRetry }) => {
  if (loading) {
    return (
      <div className="flex justify-center items-center p-10">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center p-10 bg-red-50 rounded-lg">
        <p className="text-red-600 mb-4">{error}</p>
        <button
          onClick={onRetry}
          className="px-4 py-2 bg-red-500 text-white font-semibold rounded-lg hover:bg-red-600 transition-colors"
        >
          Retry
        </button>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="text-center p-10 bg-gray-50 rounded-lg">
        <p className="text-gray-500">No items found. Try a different search!</p>
      </div>
    );
  }

  return (
    <ul className="mt-4">
      {items.map(item => (
        <ListItem key={item} item={item} />
      ))}
    </ul>
  );
};

export default ItemList