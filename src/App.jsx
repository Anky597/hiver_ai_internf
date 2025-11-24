import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import EmailClassifier from './pages/EmailClassifier';
import SentimentAnalyzer from './pages/SentimentAnalyzer';
import RagSystem from './pages/RagSystem';

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/classify" element={<EmailClassifier />} />
        <Route path="/sentiment" element={<SentimentAnalyzer />} />
        <Route path="/rag" element={<RagSystem />} />
      </Routes>
    </Layout>
  );
}

export default App;
