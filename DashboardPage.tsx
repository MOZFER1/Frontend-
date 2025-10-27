import React, { useState } from 'react';
import { Navigate } from 'react-router-dom';
import '../AI.css';
import { useAppContext } from '../context/AppContext';
import { contentAPI } from '../services/api';

const DashboardPage: React.FC = () => {
  const { isAuthenticated, user, generatedContent, setGeneratedContent, isGenerating, setIsGenerating } = useAppContext();

  const [activeTab, setActiveTab] = useState<'images' | 'videos'>('images');
  const [imageDesc, setImageDesc] = useState('');
  const [videoDesc, setVideoDesc] = useState('');
  const [showResults, setShowResults] = useState(false);

  const handleGenerate = async (type: 'image' | 'video') => {
    if (isGenerating) return;
    const desc = (type === 'image' ? imageDesc : videoDesc).trim();
    if (!desc) return;

    setIsGenerating(true);

    // Simulate AI generation - replace with real API later
    setTimeout(async () => {
      const newContent = {
        id: Date.now(),
        type,
        description: desc,
        url: `https://via.placeholder.com/400x300/${type === 'image' ? '667eea' : '764ba2'}/ffffff?text=AI+Generated+${type}`,
        timestamp: new Date().toISOString()
      };
      
      // Save to database if user is logged in
      if (user && user.id) {
        try {
          await contentAPI.saveContent(
            user.id,
            type,
            desc,
            newContent.url
          );
        } catch (error) {
          console.error('Failed to save content:', error);
        }
      }
      
      setGeneratedContent((prev: any[]) => [newContent, ...prev]);
      setShowResults(true);
      setIsGenerating(false);
      if (type === 'image') setImageDesc('');
      else setVideoDesc('');
    }, 1400);
  };

  if (!isAuthenticated) return <Navigate to="/login" replace />;

  return (
    <div className="dashboard">
      {/* Hero Section */}
      <section className="hero">
        <h1>
          <span className="bold">Create Stunning</span>{' '}
          <span className="highlight">AI Content</span>
        </h1>
        <p className="subtitle">
          Transform your ideas into beautiful images and videos using cutting-edge AI technology.
        </p>
      </section>

      {/* Tab Buttons */}
      <div className="dashboard-tabs">
        <button
          className={`dashboard-tab-btn ${activeTab === 'images' ? 'active' : ''}`}
          onClick={() => setActiveTab('images')}
        >
          Generate Images
        </button>
        <button
          className={`dashboard-tab-btn ${activeTab === 'videos' ? 'active' : ''}`}
          onClick={() => setActiveTab('videos')}
        >
          Generate Videos
        </button>
      </div>

      {/* Main Content Area */}
      <section className="dashboard-content">
        <div className="dashboard-main">
          <div className="dashboard-form">
            <label className="dashboard-label">
              {activeTab === 'images' 
                ? 'Describe the image you want to create...' 
                : 'Describe the video you want to create...'}
            </label>
            <textarea
              className="dashboard-textarea"
              value={activeTab === 'images' ? imageDesc : videoDesc}
              onChange={(e) => activeTab === 'images' ? setImageDesc(e.target.value) : setVideoDesc(e.target.value)}
              placeholder={activeTab === 'images' 
                ? 'e.g., A serene mountain landscape at sunset with purple clouds' 
                : 'e.g., A time-lapse of city lights at night with moving traffic'}
            />

            <div className="dashboard-dropdowns">
              {activeTab === 'images' ? (
                <>
                  <select className="dashboard-select">
                    <option>Square (1024x1024)</option>
                    <option>Portrait (1024x1536)</option>
                    <option>Landscape (1536x1024)</option>
                  </select>
                  <select className="dashboard-select">
                    <option>Standard</option>
                    <option>High</option>
                    <option>Ultra</option>
                  </select>
                </>
              ) : (
                <>
                  <select className="dashboard-select">
                    <option>5 seconds</option>
                    <option>10 seconds</option>
                    <option>20 seconds</option>
                  </select>
                  <select className="dashboard-select">
                    <option>720p</option>
                    <option>1080p</option>
                    <option>4K</option>
                  </select>
                </>
              )}
            </div>

            <button
              className="dashboard-generate-btn"
              onClick={() => handleGenerate(activeTab === 'images' ? 'image' : 'video')}
              disabled={isGenerating || (activeTab === 'images' ? !imageDesc.trim() : !videoDesc.trim())}
            >
              {isGenerating ? 'Generating...' : 'Generate for free'}
            </button>
          </div>

          <div className="dashboard-tips">
            <h3>💡 {activeTab === 'images' ? 'Image' : 'Video'} Generation Tips</h3>
            <ul>
              {activeTab === 'images' ? (
                <>
                  <li>Be specific about colors, lighting, and composition</li>
                  <li>Include art style preferences</li>
                  <li>Mention camera angles or perspectives</li>
                  <li>Add mood or atmosphere descriptions</li>
                  <li>Try different style presets for unique looks</li>
                </>
              ) : (
                <>
                  <li>Describe motion and movement clearly</li>
                  <li>Specify camera movements</li>
                  <li>Include timing references</li>
                  <li>Mention lighting changes or effects</li>
                  <li>Keep scenes simple for better results</li>
                </>
              )}
            </ul>
          </div>
        </div>
      </section>

      {/* Results Section */}
      {showResults && generatedContent.length > 0 && (
        <section className="results-section">
          <div className="results-header">
            <h2>Generated Content</h2>
            <button className="close-results-btn" onClick={() => setShowResults(false)}>✕</button>
          </div>
          <div className="results-grid">
            {generatedContent.map((c: any) => (
              <div key={c.id} className="content-item">
                {c.type === 'image' ? (
                  <img src={c.url} alt={c.description} />
                ) : (
                  <video src={c.url} controls />
                )}
                <p>{c.description}</p>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default DashboardPage;