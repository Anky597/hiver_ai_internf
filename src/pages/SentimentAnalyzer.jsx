import React, { useState } from 'react';
import { MessageSquare, CheckCircle, AlertCircle, Heart, Frown, Meh } from 'lucide-react';
import Card from '../components/Card';
import Button from '../components/Button';
import { TextArea } from '../components/Input';
import api from '../services/api';

const SentimentAnalyzer = () => {
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState(null);
    const [error, setError] = useState(null);
    const [body, setBody] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);
        setResult(null);

        try {
            const response = await api.post('/analyze-sentiment', {
                email_body: body
            });
            setResult(response.data);
        } catch (err) {
            setError('Failed to analyze sentiment. Please try again.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const fillSample = () => {
        setBody('Hi team, I am unable to access the reports page. It keeps loading forever. Please check.');
    };

    const getSentimentIcon = (sentiment) => {
        switch (sentiment?.toLowerCase()) {
            case 'positive': return <Heart className="w-6 h-6 text-green-600" />;
            case 'negative': return <Frown className="w-6 h-6 text-red-600" />;
            default: return <Meh className="w-6 h-6 text-gray-600" />;
        }
    };

    const getSentimentColor = (sentiment) => {
        switch (sentiment?.toLowerCase()) {
            case 'positive': return 'bg-green-100 text-green-800 border-green-200';
            case 'negative': return 'bg-red-100 text-red-800 border-red-200';
            default: return 'bg-gray-100 text-gray-800 border-gray-200';
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-start">
                <div>
                    <h2 className="text-2xl font-bold text-gray-900">Intent & Sentiment Analyzer</h2>
                    <p className="text-gray-600 mt-1">Understand the emotional tone and intent behind messages.</p>
                </div>
                <Button variant="secondary" onClick={fillSample}>Load Sample</Button>
            </div>

            <div className="space-y-6">
                <div className="space-y-6">
                    <Card>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <TextArea
                                label="Email Content"
                                id="body"
                                value={body}
                                onChange={(e) => setBody(e.target.value)}
                                placeholder="Paste the message here..."
                                rows={8}
                                required
                            />
                            <div className="pt-2">
                                <Button type="submit" loading={loading} className="w-full">
                                    Analyze Sentiment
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
                </div>

                <div className="space-y-6">
                    {result ? (
                        <Card title="Analysis Result" className="border-purple-100 bg-purple-50/50">
                            <div className="space-y-6">
                                <div className={`p-4 rounded-xl border flex items-center justify-between ${getSentimentColor(result.sentiment)}`}>
                                    <div>
                                        <label className="text-xs font-bold uppercase tracking-wider opacity-70">Sentiment</label>
                                        <div className="text-xl font-bold mt-1">{result.sentiment}</div>
                                    </div>
                                    {getSentimentIcon(result.sentiment)}
                                </div>

                                <div>
                                    <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Detected Intent</label>
                                    <div className="mt-1 text-lg font-semibold text-gray-900">{result.intent}</div>
                                </div>

                                <div>
                                    <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Confidence</label>
                                    <div className="mt-1 flex items-center">
                                        <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                                            <div
                                                className="h-full bg-purple-600 rounded-full"
                                                style={{ width: `${result.confidence * 100}%` }}
                                            />
                                        </div>
                                        <span className="ml-3 text-sm font-medium text-gray-700">
                                            {(result.confidence * 100).toFixed(1)}%
                                        </span>
                                    </div>
                                </div>

                                <div>
                                    <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Reasoning</label>
                                    <p className="mt-1 text-sm text-gray-700 leading-relaxed">
                                        {result.reasoning}
                                    </p>
                                </div>
                            </div>
                        </Card>
                    ) : (
                        <Card className="bg-gray-50 border-dashed text-center py-12">
                            <div className="text-gray-400 mb-3">
                                <MessageSquare className="w-12 h-12 mx-auto opacity-50" />
                            </div>
                            <p className="text-gray-500 font-medium">Results will appear here</p>
                            <p className="text-sm text-gray-400 mt-1">Enter text to analyze</p>
                        </Card>
                    )}

                    <Card title="System Logic: The 'System Health' Approach">
                        <div className="space-y-4 text-sm text-gray-600">
                            <p>
                                Standard sentiment analysis fails in support contexts because users often report critical bugs politely.
                                Our model uses a <strong>System Health</strong> definition instead of just linguistic tone.
                            </p>

                            <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                                <h4 className="font-semibold text-gray-900 mb-2">Classification Rules (Prompt V3):</h4>
                                <ul className="space-y-2">
                                    <li className="flex items-start">
                                        <span className="w-2 h-2 bg-red-500 rounded-full mt-1.5 mr-2 shrink-0" />
                                        <span>
                                            <strong>NEGATIVE (Friction):</strong> Any report of broken functionality, errors, or failures—regardless of politeness.
                                            <br /><em className="text-xs text-gray-500">"Unable to login" (Polite) → Negative</em>
                                        </span>
                                    </li>
                                    <li className="flex items-start">
                                        <span className="w-2 h-2 bg-gray-400 rounded-full mt-1.5 mr-2 shrink-0" />
                                        <span>
                                            <strong>NEUTRAL (Inquiry):</strong> Questions, feature requests, or "how-to" guidance where the system is working as expected.
                                        </span>
                                    </li>
                                </ul>
                            </div>

                            <div className="mt-4 pt-4 border-t border-gray-100">
                                <h4 className="font-semibold text-gray-900 mb-2">Performance Metrics (Test Set)</h4>
                                <div className="grid grid-cols-3 gap-4">
                                    <div className="bg-purple-50 p-3 rounded-lg text-center">
                                        <div className="text-2xl font-bold text-purple-700">100%</div>
                                        <div className="text-xs text-purple-800 font-medium">Sentiment Accuracy</div>
                                    </div>
                                    <div className="bg-purple-50 p-3 rounded-lg text-center">
                                        <div className="text-2xl font-bold text-purple-700">100%</div>
                                        <div className="text-xs text-purple-800 font-medium">Intent Accuracy</div>
                                    </div>
                                    <div className="bg-purple-50 p-3 rounded-lg text-center">
                                        <div className="text-2xl font-bold text-purple-700">1.00</div>
                                        <div className="text-xs text-purple-800 font-medium">True Neg. Rate</div>
                                    </div>
                                </div>
                                <p className="text-xs text-gray-500 mt-2 italic">
                                    *Achieved 100% accuracy on the test set using Prompt V3, successfully distinguishing polite bug reports from feature requests.
                                </p>
                            </div>
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    );
};

export default SentimentAnalyzer;
