import React from 'react';

export const Input = ({ label, id, error, className = '', ...props }) => {
    return (
        <div className={`space-y-1 ${className}`}>
            {label && <label htmlFor={id} className="block text-sm font-medium text-gray-700">{label}</label>}
            <input
                id={id}
                className={`w-full px-3 py-2 border rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all ${error ? 'border-red-500' : 'border-gray-300'
                    }`}
                {...props}
            />
            {error && <p className="text-sm text-red-600">{error}</p>}
        </div>
    );
};

export const TextArea = ({ label, id, error, className = '', ...props }) => {
    return (
        <div className={`space-y-1 ${className}`}>
            {label && <label htmlFor={id} className="block text-sm font-medium text-gray-700">{label}</label>}
            <textarea
                id={id}
                className={`w-full px-3 py-2 border rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all ${error ? 'border-red-500' : 'border-gray-300'
                    }`}
                {...props}
            />
            {error && <p className="text-sm text-red-600">{error}</p>}
        </div>
    );
};
