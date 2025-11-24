import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, MessageSquare, Database, ArrowRight, Phone, Linkedin } from 'lucide-react';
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

            <div className="mt-12 pt-8 border-t border-gray-200">
                <Card className="bg-gradient-to-r from-gray-50 to-white border-gray-200">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                        <div>
                            <h2 className="text-lg font-semibold text-gray-900">Submission Details</h2>
                            <p className="text-sm text-gray-500 mt-1">Submitted by Aniket Nikam</p>
                        </div>
                        <div className="flex flex-wrap gap-4 md:gap-8 text-sm text-gray-600">
                            <div className="flex items-center gap-2">
                                <span className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                                    <Mail className="w-4 h-4" />
                                </span>
                                <span>aniketikam341@gmail.com</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="p-2 bg-green-50 text-green-600 rounded-lg">
                                    <Phone className="w-4 h-4" />
                                </span>
                                <span>9209067817</span>
                            </div>
                            <a
                                href="https://www.linkedin.com/in/nikamaniket/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-2 hover:text-blue-600 transition-colors"
                            >
                                <span className="p-2 bg-blue-50 text-blue-700 rounded-lg">
                                    <Linkedin className="w-4 h-4" />
                                </span>
                                <span>LinkedIn Profile</span>
                            </a>
                        </div>
                    </div>
                </Card>
            </div>
        </div>
    );
};

export default Home;
