import React, { useState } from 'react';
import { X, Code2, Database, Search, Loader2, GitBranch } from 'lucide-react';

interface RepositoryContextModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const RepositoryContextModal: React.FC<RepositoryContextModalProps> = ({
  isOpen,
  onClose,
}) => {
  if (!isOpen) return null;
  const [repoUrl, setRepoUrl] = useState('');
  const [isIndexing, setIsIndexing] = useState(false);
  const [indexResult, setIndexResult] = useState<any>(null);
  
  const [query, setQuery] = useState('');
  const [isQuerying, setIsQuerying] = useState(false);
  const [queryResult, setQueryResult] = useState<any>(null);

  const handleIndexRepo = async () => {
    if (!repoUrl) return;
    setIsIndexing(true);
    setIndexResult(null);
    try {
      const res = await fetch('/api/v1/index', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ repositoryUrl: repoUrl })
      });
      if (!res.ok) throw new Error('Failed to index repository');
      const data = await res.json();
      setIndexResult(data.repository);
    } catch (err) {
      console.error(err);
      alert('Error indexing repository');
    } finally {
      setIsIndexing(false);
    }
  };

  const handleQueryContext = async () => {
    if (!query) return;
    setIsQuerying(true);
    setQueryResult(null);
    try {
      const res = await fetch('/api/v1/context/query', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          repositoryId: indexResult?.id,
          query: query
        })
      });
      if (!res.ok) throw new Error('Failed to query context');
      const data = await res.json();
      setQueryResult(data);
    } catch (err) {
      console.error(err);
      alert('Error querying context');
    } finally {
      setIsQuerying(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/80 backdrop-blur-md overflow-y-auto animate-in fade-in duration-200">
      <div className="relative w-full max-w-4xl my-8 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden">
        
        {/* Header */}
        <div className="p-6 bg-gradient-to-r from-emerald-900 via-teal-900 to-slate-950 text-white relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-black/40 hover:bg-black/60 text-white transition-all backdrop-blur-sm"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-3 mb-2">
            <div className="p-2.5 rounded-xl bg-white/10 border border-white/20 text-emerald-400">
              <Database className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-2xl font-extrabold tracking-tight">
                Codebase Context Engine
              </h2>
              <p className="text-xs text-teal-200">
                Index repositories once and query relevant context via API.
              </p>
            </div>
          </div>
        </div>

        <div className="p-6 sm:p-8 space-y-8">
          
          {/* Indexing Section */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold uppercase text-slate-500 flex items-center gap-2">
              <GitBranch className="w-4 h-4" /> 1. Index Repository
            </h3>
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="text"
                value={repoUrl}
                onChange={(e) => setRepoUrl(e.target.value)}
                placeholder="e.g. https://github.com/facebook/react"
                className="flex-1 px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm dark:text-white font-mono"
              />
              <button
                onClick={handleIndexRepo}
                disabled={isIndexing || !repoUrl}
                className="px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white font-bold text-sm shadow-lg flex items-center justify-center gap-2 transition-all shrink-0"
              >
                {isIndexing ? <Loader2 className="w-4 h-4 animate-spin" /> : <Database className="w-4 h-4" />}
                <span>Index Codebase</span>
              </button>
            </div>
            {indexResult && (
              <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-400 text-sm font-medium flex items-center gap-2">
                ✅ Repository indexed successfully. ID: <span className="font-mono bg-white/10 px-2 py-0.5 rounded">{indexResult.id}</span>
              </div>
            )}
          </div>

          {/* Query Section */}
          <div className="space-y-4 pt-4 border-t border-slate-200 dark:border-slate-800">
            <h3 className="text-sm font-bold uppercase text-slate-500 flex items-center gap-2">
              <Search className="w-4 h-4" /> 2. Query Context
            </h3>
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="e.g. Where is authentication implemented?"
                className="flex-1 px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm dark:text-white"
              />
              <button
                onClick={handleQueryContext}
                disabled={isQuerying || !query}
                className="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white font-bold text-sm shadow-lg flex items-center justify-center gap-2 transition-all shrink-0"
              >
                {isQuerying ? <Loader2 className="w-4 h-4 animate-spin" /> : <Code2 className="w-4 h-4" />}
                <span>Fetch Context</span>
              </button>
            </div>
            
            {queryResult && (
              <div className="mt-4 p-4 rounded-xl bg-slate-100 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700">
                <div className="flex justify-between items-center mb-3">
                  <h4 className="text-xs font-bold uppercase text-slate-500">Relevant Code Chunks</h4>
                  <span className="text-[10px] font-mono bg-slate-200 dark:bg-slate-800 px-2 py-1 rounded text-slate-600 dark:text-slate-400">
                    Est. Tokens: {queryResult.estimatedTokens}
                  </span>
                </div>
                <div className="space-y-4">
                  {queryResult.context.map((ctx: any, idx: number) => (
                    <div key={idx} className="bg-white dark:bg-slate-950 rounded-lg border border-slate-200 dark:border-slate-800 overflow-hidden">
                      <div className="px-3 py-2 bg-slate-50 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex justify-between items-center">
                        <span className="text-xs font-mono text-slate-700 dark:text-slate-300 font-bold">{ctx.file}</span>
                        <span className="text-[10px] uppercase text-emerald-500 font-bold">Match: {Math.round(ctx.relevanceScore * 100)}%</span>
                      </div>
                      <pre className="p-4 text-xs font-mono text-slate-800 dark:text-slate-200 overflow-x-auto">
                        <code>{ctx.content}</code>
                      </pre>
                      <div className="px-3 py-1.5 bg-slate-50 dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 text-[10px] text-slate-500 italic">
                        Reason: {ctx.reason}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
};
