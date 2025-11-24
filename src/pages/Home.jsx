import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, MessageSquare, Database, ArrowRight } from 'lucide-react';
import Card from '../components/Card';

const Home = () => {
    const tools = [
        {
            title: 'Smart Email Tagger',
            description: 'Automatically classify incoming emails into predefined categories with high precision.',
            icon: Mail,
            path: '/classify',
            color: 'bg-blue-100 text-blue-600',
        },
        {
            title: 'Intent & Sentiment Analyzer',
            description: 'Analyze the emotional tone and specific intent behind customer messages.',
            icon: MessageSquare,
            path: '/sentiment',
            color: 'bg-purple-100 text-purple-600',
        },
        {
            title: 'Knowledge Base Assistant',
            description: 'RAG-powered system to answer customer queries using your internal documentation.',
            icon: Database,
            path: '/rag',
            color: 'bg-green-100 text-green-600',
        },
    ];

    return (
        <div className="space-y-8">
            <div className="text-center space-y-4 py-8">
                <h1 className="text-4xl font-bold text-gray-900">AI Customer Support Dashboard</h1>
                <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                    Demonstrating advanced AI capabilities for modern support teams.
                </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
                {tools.map((tool) => {
                    const Icon = tool.icon;
                    return (
                        <Link key={tool.path} to={tool.path} className="block group">
                            <Card className="h-full transition-shadow hover:shadow-md border-transparent hover:border-gray-200">
                                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${tool.color}`}>
                                    <Icon className="w-6 h-6" />
                                </div>
                                <h3 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                                    {tool.title}
                                </h3>
                                <p className="text-gray-600 mb-4">
                                    {tool.description}
                                </p>
                                <div className="flex items-center text-sm font-medium text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity">
                                    Try it out <ArrowRight className="w-4 h-4 ml-1" />
                                </div>
                            </Card>
                        </Link>
                    );
                })}
            </div>
        </div>
    );
};

export default Home;
