import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { X, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { apiRequest } from "@/lib/queryClient";

interface SearchOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SearchOverlay({ isOpen, onClose }: SearchOverlayProps) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<string[]>([]);

  const searchMutation = useMutation({
    mutationFn: async (searchQuery: string) => {
      const response = await apiRequest('POST', '/api/search', { query: searchQuery });
      return response.json();
    },
    onSuccess: (data) => {
      setResults(data.results || []);
    },
    onError: () => {
      setResults([]);
    }
  });

  const handleSearch = (value: string) => {
    setQuery(value);
    if (value.trim()) {
      searchMutation.mutate(value);
    } else {
      setResults([]);
    }
  };

  const handleClose = () => {
    setQuery("");
    setResults([]);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50">
      <div className="min-h-screen flex items-start justify-center pt-20">
        <div className="bg-white dark:bg-dark-800 rounded-2xl p-8 max-w-2xl w-full mx-4 max-h-[80vh] overflow-y-auto">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-2xl font-bold">Search Portfolio</h3>
            <Button
              variant="ghost"
              onClick={handleClose}
              className="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
            >
              <X className="w-6 h-6" />
            </Button>
          </div>
          
          <div className="mb-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                type="text"
                value={query}
                onChange={(e) => handleSearch(e.target.value)}
                className="pl-10"
                placeholder="Search projects, skills, experience..."
                autoFocus
              />
            </div>
          </div>
          
          <div className="space-y-4">
            {searchMutation.isPending && (
              <div className="text-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500 mx-auto"></div>
                <p className="mt-2 text-gray-500">Searching...</p>
              </div>
            )}
            
            {!searchMutation.isPending && results.length === 0 && query && (
              <p className="text-gray-500 text-center py-8">
                No results found for "{query}". Try different keywords.
              </p>
            )}
            
            {!query && (
              <p className="text-gray-500 text-center py-8">
                Start typing to search through my portfolio content...
              </p>
            )}
            
            {results.map((result, index) => (
              <div 
                key={index} 
                className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors"
              >
                <p className="text-sm">{result}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
