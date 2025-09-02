import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { allItems } from './assets/data';
import ItemList from './components/ItemList';

function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState('');
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearchTerm(searchTerm);
    }, 500);

   
    return () => {
      clearTimeout(handler);
    };
  }, [searchTerm]); 

  
  const fetchData = useCallback(async (signal) => {
    setLoading(true);
    setError(null);
    console.log(`Fetching data for: "${debouncedSearchTerm}"`);

    try {
      await new Promise(resolve => setTimeout(resolve, 800));

      if (signal.aborted) {
        console.log("Fetch aborted");
        return;
      }

      
      if (Math.random() > 0.8 && debouncedSearchTerm) {
        throw new Error('Failed to fetch data. Please try again!');
      }

      // Filter results based on the debounced term
      const filteredItems = debouncedSearchTerm
        ? allItems.filter(item =>
            item.toLowerCase().includes(debouncedSearchTerm.toLowerCase())
          )
        : allItems;

      setItems(filteredItems);

    } catch (err) {
      if (err.name !== 'AbortError') {
         setError(err.message);
      }
    } finally {
      setLoading(false);
    }
  }, [debouncedSearchTerm]); 

  useEffect(() => {
      const controller = new AbortController();
      fetchData(controller.signal);

      return () => {
          controller.abort();
      };
  }, [debouncedSearchTerm, fetchData]);

  const handleRetry = useCallback(() => {
    fetchData(new AbortController().signal);
  }, [fetchData]);

  return (
    <div className="min-h-screen bg-gray-100 font-sans p-4 sm:p-6 md:p-8">
      <div className="max-w-2xl mx-auto bg-white rounded-xl shadow-lg p-6">
        <header className="mb-6">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Search Items</h1>
          <p className="text-gray-500">Start typing to filter the list of fruits.</p>
        </header>

       
        <input
          type="text"
          placeholder="e.g., Apple"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-shadow duration-200"
        />

        {/* The list, which handles its own loading, error, and empty states */}
        <div className="mt-6">
            <ItemList items={items} loading={loading} error={error} onRetry={handleRetry} />
        </div>
      </div>
    </div>
  );
}

export default App;
