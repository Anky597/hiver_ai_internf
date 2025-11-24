import React, { useState } from 'react';
import { Database, Search, BookOpen, AlertCircle } from 'lucide-react';
import Card from '../components/Card';
import Button from '../components/Button';
import { Input } from '../components/Input';
import api from '../services/api';
import ReactMarkdown from 'react-markdown';

const RagSystem = () => {
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState(null);
    const [error, setError] = useState(null);
    const [query, setQuery] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);
        setResult(null);

        try {
            const response = await api.post('/rag-query', {
                query: query
            });
            setResult(response.data);
        } catch (err) {
            setError('Failed to get answer. Please try again.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const fillSample = () => {
        setQuery('Does Hiver integrate with Salesforce?');
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-start">
                <div>
                    <h2 className="text-2xl font-bold text-gray-900">Knowledge Base Assistant</h2>
                    <p className="text-gray-600 mt-1">Ask questions and get answers based on your documentation.</p>
                </div>
                <Button variant="secondary" onClick={fillSample}>Load Sample</Button>
            </div>

            <div className="space-y-6">
                <div className="space-y-6">
                    <Card>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="relative">
                                <Input
                                    label="Your Question"
                                    id="query"
                                    value={query}
                                    onChange={(e) => setQuery(e.target.value)}
                                    placeholder="e.g., How do I reset my password?"
                                    className="pl-0"
                                    required
                                />
                                <Search className="absolute right-3 top-9 text-gray-400 w-5 h-5" />
                            </div>
                            <div className="pt-2">
                                <Button type="submit" loading={loading} className="w-full">
                                    Find Answer
                                </Button>
                            </div>
                        </form>
                    </Card>

                    {error && (
                        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg flex items-center">
                            <AlertCircle className="w-5 h-5 mr-2" />
                            {error}
                        </div>
                    )}

                    {result && (
                        <div className="space-y-6">
                            <Card title="AI Answer" className="border-green-100 bg-green-50/30">
                                <div className="prose prose-sm max-w-none text-gray-800">
                                    <ReactMarkdown>{result.answer}</ReactMarkdown>
                                </div>
                            </Card>

                            {result.sources && result.sources.length > 0 && (
                                <Card title="Sources Used">
                                    <div className="space-y-3">
                                        {result.sources.map((source, index) => (
                                            <div key={index} className="p-3 bg-gray-50 rounded-lg border border-gray-100 text-sm">
                                                <div className="flex items-center mb-1">
                                                    <BookOpen className="w-4 h-4 text-gray-400 mr-2" />
                                                    <span className="font-medium text-gray-700">Source {index + 1}</span>
                                                    {source.score && (
                                                        <span className="ml-auto text-xs text-gray-500">
                                                            Relevance: {(source.score).toFixed(2)}
                                                        </span>
                                                    )}
                                                </div>
                                                <p className="text-gray-600 line-clamp-2">{source.content}</p>
                                            </div>
                                        ))}
                                    </div>
                                </Card>
                            )}
                        </div>
                    )}
                </div>

                <div className="space-y-6">
                    {result ? (
                        <Card title="Reasoning Process" className="bg-gray-50">
                            <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-wrap">
                                {result.reasoning}
                            </p>
                        </Card>
                    ) : (
                        <Card className="bg-gray-50 border-dashed text-center py-12">
                            <div className="text-gray-400 mb-3">
                                <Database className="w-12 h-12 mx-auto opacity-50" />
                            </div>
                            <p className="text-gray-500 font-medium">Results will appear here</p>
                            <p className="text-sm text-gray-400 mt-1">Ask a question to start</p>
                        </Card>
                    )}

                    <Card title="System Architecture: Hybrid Search & Reranking">
                        <div className="space-y-4 text-sm text-gray-600">
                            <div className="space-y-2">
                                <h4 className="font-semibold text-gray-900">1. Semantic Chunking</h4>
                                <p>
                                    Instead of fixed-size splitting, we use custom parsers for JSON data (Features, Pricing, Updates) to ensure each chunk is a self-contained unit of information.
                                </p>
                            </div>

                            <div className="space-y-2">
                                <h4 className="font-semibold text-gray-900">2. Retrieval Pipeline</h4>
                                <ul className="list-disc list-inside space-y-1 ml-1">
                                    <li><strong>Vector Search (Recall):</strong> Uses <code>all-MiniLM-L6-v2</code> to capture semantic meaning (e.g., "tracking" matches "analytics").</li>
                                    <li><strong>Keyword Search (Precision):</strong> Uses Supabase full-text search to capture exact terms like "CSAT" or "SLA".</li>
                                    <li><strong>Cross-Encoder Reranking:</strong> The top 20 results are re-scored using <code>ms-marco-TinyBERT-L-2-v2</code> to filter noise.</li>
                                </ul>
                            </div>

                            <div className="mt-4 pt-4 border-t border-gray-100">
                                <h4 className="font-semibold text-gray-900 mb-3">Retrieval Performance (Top-K Metrics)</h4>

                                {/* Metrics Table */}
                                <div className="overflow-x-auto">
                                    <table className="min-w-full text-xs text-left">
                                        <thead className="bg-gray-50 font-semibold text-gray-700">
                                            <tr>
                                                <th className="px-3 py-2">Metric</th>
                                                <th className="px-3 py-2">@ K=1</th>
                                                <th className="px-3 py-2">@ K=3</th>
                                                <th className="px-3 py-2">@ K=5</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-gray-100">
                                            <tr>
                                                <td className="px-3 py-2 font-medium text-gray-900">Precision</td>
                                                <td className="px-3 py-2">0.64</td>
                                                <td className="px-3 py-2">0.28</td>
                                                <td className="px-3 py-2">0.17</td>
                                            </tr>
                                            <tr className="bg-green-50/50">
                                                <td className="px-3 py-2 font-medium text-green-800">Recall</td>
                                                <td className="px-3 py-2 text-green-700">0.59</td>
                                                <td className="px-3 py-2 font-bold text-green-700">0.74</td>
                                                <td className="px-3 py-2 text-green-700">0.74</td>
                                            </tr>
                                            <tr>
                                                <td className="px-3 py-2 font-medium text-gray-900">F1 Score</td>
                                                <td className="px-3 py-2">0.61</td>
                                                <td className="px-3 py-2">0.40</td>
                                                <td className="px-3 py-2">0.27</td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </div>

                                <div className="mt-4">
                                    <img
                                        src="/retrieval_metrics.png"
                                        alt="Retrieval Metrics Chart"
                                        className="w-full rounded-lg border border-gray-200 shadow-sm"
                                    />
                                    <p className="text-xs text-gray-500 mt-2 text-center">
                                        Visualizing Recall vs. Precision across different K values.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    );
};

export default RagSystem;
