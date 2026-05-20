/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo, useEffect } from 'react';
import { 
  Globe, 
  Compass, 
  Search, 
  BookOpen, 
  Award, 
  Users, 
  Layers, 
  MapPin, 
  RotateCcw, 
  CheckCircle, 
  XCircle, 
  Clock, 
  Sparkles, 
  HelpCircle, 
  ChevronRight,
  TrendingUp,
  Map,
  Moon,
  Volume2
} from 'lucide-react';
import { countries, continents, facts, quizQuestions } from './data';
import { Country, Continent, QuizQuestion, GeographyFact } from './types';

export default function App() {
  // Navigation & Views
  const [currentView, setCurrentView] = useState<'map' | 'quiz' | 'facts'>('map');
  
  // Filtering & Selection
  const [selectedContinent, setSelectedContinent] = useState<string>('dunyo');
  const [hoveredContinent, setHoveredContinent] = useState<string | null>(null);
  const [selectedCountryId, setSelectedCountryId] = useState<string | null>('uzb'); // default to Uzbekistan
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [hoveredCountry, setHoveredCountry] = useState<Country | null>(null);

  // Facts Filtration
  const [selectedFactCategory, setSelectedFactCategory] = useState<string>('Barchasi');

  // Quiz Game State
  const [quizStarted, setQuizStarted] = useState<boolean>(false);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(0);
  const [quizScore, setQuizScore] = useState<number>(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [quizAnswered, setQuizAnswered] = useState<boolean>(false);
  const [quizCompleted, setQuizCompleted] = useState<boolean>(false);
  const [quizTimeLeft, setQuizTimeLeft] = useState<number>(15); // 15 seconds per question

  // Ticker Fun Fact indexing
  const [tickerFactIndex, setTickerFactIndex] = useState<number>(0);

  // 1. Ticker factual update routine
  useEffect(() => {
    const timer = setInterval(() => {
      setTickerFactIndex((prev) => (prev + 1) % facts.length);
    }, 12000);
    return () => clearInterval(timer);
  }, []);

  // 2. Quiz Timer Countdown
  useEffect(() => {
    if (!quizStarted || quizAnswered || quizCompleted || currentView !== 'quiz') return;

    if (quizTimeLeft === 0) {
      // Time is up, count as incorrect
      setSelectedAnswer('');
      setQuizAnswered(true);
      return;
    }

    const timer = setTimeout(() => {
      setQuizTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [quizTimeLeft, quizStarted, quizAnswered, quizCompleted, currentView]);

  // Derived filtered country listing
  const filteredCountries = useMemo(() => {
    return countries.filter((country) => {
      const matchesContinent = selectedContinent === 'dunyo' || country.continentId === selectedContinent;
      const matchesSearch = searchQuery.trim() === '' || 
        country.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        country.capital.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesContinent && matchesSearch;
    });
  }, [selectedContinent, searchQuery]);

  // Active Selected Country object lookup
  const activeCountry = useMemo(() => {
    if (!selectedCountryId) return null;
    return countries.find((c) => c.id === selectedCountryId) || null;
  }, [selectedCountryId]);

  // Selected Continent metadata lookup
  const activeContinentMeta = useMemo(() => {
    return continents.find((c) => c.id === selectedContinent) || continents[0];
  }, [selectedContinent]);

  // Fact category options list
  const factCategories = ['Barchasi', 'Yer', 'Okean', 'Togʻlar', 'Iqlim', 'Gʻaroyibot'];

  // Filtered facts based on chosen category
  const filteredFactsList = useMemo(() => {
    if (selectedFactCategory === 'Barchasi') return facts;
    return facts.filter((f) => f.category === selectedFactCategory);
  }, [selectedFactCategory]);

  // Quiz initiation
  const handleStartQuiz = () => {
    setQuizStarted(true);
    setCurrentQuestionIndex(0);
    setQuizScore(0);
    setSelectedAnswer(null);
    setQuizAnswered(false);
    setQuizCompleted(false);
    setQuizTimeLeft(15);
  };

  // Submit selected answer in Quiz
  const handleSelectQuizAnswer = (option: string) => {
    if (quizAnswered) return;
    setSelectedAnswer(option);
    setQuizAnswered(true);

    const currentQuestion = quizQuestions[currentQuestionIndex];
    if (option === currentQuestion.correctAnswer) {
      setQuizScore((prev) => prev + 1);
    }
  };

  // Move to next question or end game
  const handleNextQuizQuestion = () => {
    if (currentQuestionIndex + 1 < quizQuestions.length) {
      setCurrentQuestionIndex((prev) => prev + 1);
      setSelectedAnswer(null);
      setQuizAnswered(false);
      setQuizTimeLeft(15);
    } else {
      setQuizCompleted(true);
    }
  };

  // Format big populations nicely in Uzbek context
  const formatPopulation = (num: number) => {
    if (num >= 1000000000) {
      return `${(num / 1000000000).toFixed(1)} mlrd`;
    }
    if (num >= 1000000) {
      return `${(num / 1000000).toFixed(1)} mln`;
    }
    return num.toLocaleString('uz-UZ');
  };

  return (
    <div className="app-container" id="app_root">
      
      {/* HEADER BAR */}
      <header className="app-header" id="header_section">
        <div className="header-brand">
          <div className="brand-icon">
            <Globe />
          </div>
          <span className="brand-title">
            Geografiya <span className="brand-accent">Interaktiv Xaritasi</span>
          </span>
        </div>

        {/* Dynamic Country Search */}
        <div className="header-search">
          <Search className="search-icon" />
          <input 
            type="text" 
            placeholder="Davlat yoki poytaxtni qidirish..." 
            className="search-input"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              // auto scroll or reset selection if search returns nothing
              if (selectedCountryId && !countries.find(c => c.id === selectedCountryId)?.name.toLowerCase().includes(e.target.value.toLowerCase())) {
                // Keep it, but allow flexible search
              }
            }}
          />
        </div>

        {/* Global Stats Counter */}
        <div className="header-stats">
          <div className="stat-badge">
            <Award size={15} />
            <span>15 ta Davlat Jamlangan</span>
          </div>
          <div className="stat-badge" style={{ backgroundColor: 'var(--color-amber-light)', color: 'var(--color-amber)', borderColor: '#fde68a' }}>
            <Sparkles size={15} />
            <span>6 ta Qit’a</span>
          </div>
        </div>
      </header>

      {/* MASTER SPREAD CONTAINER */}
      <div className="app-workspace">
        
        {/* LEFT NAV SIDEBAR (Controlling Continents Filters) */}
        <aside className="app-sidebar" id="sidebar_section">
          <div>
            <h3 className="sidebar-section-title">Qit’alar boʻyicha saralash</h3>
            <div className="continent-list">
              {continents.map((continent) => {
                const isActive = selectedContinent === continent.id;
                // Count dynamic matching countries in our current list
                const totalCount = countries.filter(c => continent.id === 'dunyo' || c.continentId === continent.id).length;
                
                return (
                  <button
                    key={continent.id}
                    className={`continent-btn ${isActive ? 'active' : ''}`}
                    onClick={() => {
                      setSelectedContinent(continent.id);
                      setSelectedCountryId(null); // Click to see continent meta
                    }}
                    onMouseEnter={() => setHoveredContinent(continent.id)}
                    onMouseLeave={() => setHoveredContinent(null)}
                  >
                    <span>
                      <span 
                        className="continent-dot" 
                        style={{ 
                          backgroundColor: continent.color,
                          boxShadow: isActive ? `0 0 8px ${continent.color}` : 'none'
                        }}
                      />
                      {continent.name}
                    </span>
                    <span className="continent-badge">{totalCount}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quick game prompt box */}
          <div className="sidebar-card">
            <h4 className="sidebar-card-title">
              <Award size={16} className="text-amber" />
              Bilim sarmoyasi!
            </h4>
            <p className="sidebar-card-text">
              Dunyoni qay darajada yaxshi bilasiz? Oʻzingizni qiziqarli geografik viktorinada sinab koʻring!
            </p>
            <button 
              className="sidebar-card-btn"
              onClick={() => setCurrentView('quiz')}
            >
              Viktorinani boshlash
            </button>
          </div>
        </aside>

        {/* MAIN MULTI-VIEW WORK AREA */}
        <main className="map-view-wrapper">
          
          {/* VIEW SWITCH TABS BAR */}
          <div className="view-tabs-container">
            <div className="nav-tabs">
              <button 
                className={`nav-tab ${currentView === 'map' ? 'active' : ''}`}
                onClick={() => setCurrentView('map')}
              >
                <Compass size={16} /> Interaktiv Xarita
              </button>
              <button 
                className={`nav-tab ${currentView === 'quiz' ? 'active' : ''}`}
                onClick={() => setCurrentView('quiz')}
              >
                <Award size={16} /> Geografik Viktorina
              </button>
              <button 
                className={`nav-tab ${currentView === 'facts' ? 'active' : ''}`}
                onClick={() => setCurrentView('facts')}
              >
                <BookOpen size={16} /> Qiziqarli Faktlar
              </button>
            </div>
            
            <div style={{ fontSize: '12px', fontWeight: '500', color: 'var(--color-text-muted)' }}>
              Mavzu: <span style={{ color: 'var(--color-primary)', fontWeight: '700' }}>Premium Ta’limiy UI</span>
            </div>
          </div>

          {/* ------------------- VIEW 1: INTERACTIVE MAP GRID ------------------- */}
          {currentView === 'map' && (
            <div className="map-panel-grid" id="map_view_flow">
              
              {/* INTERACTIVE SVG MAP */}
              <div className="map-canvas-container">
                
                {/* TOOLTIP ON HOVER AREA */}
                {hoveredCountry && (
                  <div className="map-toolbar" style={{ left: `${hoveredCountry.x - 20}px`, top: `${hoveredCountry.y - 70}px`, pointerEvents: 'none', position: 'absolute', zIndex: 100 }}>
                    <div className="map-toolbar-title">{hoveredCountry.flag} {hoveredCountry.name}</div>
                    <div>Poytaxt: <strong>{hoveredCountry.capital}</strong></div>
                  </div>
                )}

                <svg 
                  viewBox="0 0 800 420" 
                  className="map-svg-viewport"
                >
                  {/* Stylized background grid pattern using lines if preferred */}
                  <g opacity="0.1">
                    <line x1="0" y1="100" x2="800" y2="100" stroke="var(--color-text-muted)" strokeWidth="0.5" />
                    <line x1="0" y1="200" x2="800" y2="200" stroke="var(--color-text-muted)" strokeWidth="0.5" />
                    <line x1="0" y1="300" x2="800" y2="300" stroke="var(--color-text-muted)" strokeWidth="0.5" />
                    <line x1="200" y1="0" x2="200" y2="450" stroke="var(--color-text-muted)" strokeWidth="0.5" />
                    <line x1="400" y1="0" x2="400" y2="450" stroke="var(--color-text-muted)" strokeWidth="0.5" />
                    <line x1="600" y1="0" x2="600" y2="450" stroke="var(--color-text-muted)" strokeWidth="0.5" />
                  </g>

                  {/* CONTINENT REGIONS BACKGROUNDS SHAPES */}
                  {/* SHIMOLIY AMERIKA */}
                  <path 
                    d="M 60 70 Q 140 40 230 80 T 270 150 T 170 175 T 100 160 Z" 
                    className="continent-shape"
                    style={{ 
                      fill: (selectedContinent === 'sh-amerika' || hoveredContinent === 'sh-amerika') ? 'rgba(139, 92, 246, 0.16)' : 'rgba(203, 213, 225, 0.45)',
                      stroke: (selectedContinent === 'sh-amerika' || hoveredContinent === 'sh-amerika') ? 'var(--color-rose)' : '#94a3b8',
                      cursor: 'pointer'
                    }}
                    onClick={() => {
                      setSelectedContinent('sh-amerika');
                      setSelectedCountryId(null);
                    }}
                  />
                  
                  {/* JANUBIY AMERIKA */}
                  <path 
                    d="M 150 180 Q 210 180 250 230 T 235 340 T 190 385 T 155 240 Z" 
                    className="continent-shape"
                    style={{ 
                      fill: (selectedContinent === 'j-amerika' || hoveredContinent === 'j-amerika') ? 'rgba(16, 185, 129, 0.16)' : 'rgba(203, 213, 225, 0.45)',
                      stroke: (selectedContinent === 'j-amerika' || hoveredContinent === 'j-amerika') ? 'var(--color-green)' : '#94a3b8',
                      cursor: 'pointer'
                    }}
                    onClick={() => {
                      setSelectedContinent('j-amerika');
                      setSelectedCountryId(null);
                    }}
                  />

                  {/* YEVROPA */}
                  <path 
                    d="M 260 60 Q 320 40 375 75 T 395 140 T 320 155 T 255 125 Z" 
                    className="continent-shape"
                    style={{ 
                      fill: (selectedContinent === 'yevropa' || hoveredContinent === 'yevropa') ? 'rgba(6, 182, 212, 0.16)' : 'rgba(203, 213, 225, 0.45)',
                      stroke: (selectedContinent === 'yevropa' || hoveredContinent === 'yevropa') ? 'var(--color-secondary)' : '#94a3b8',
                      cursor: 'pointer'
                    }}
                    onClick={() => {
                      setSelectedContinent('yevropa');
                      setSelectedCountryId(null);
                    }}
                  />

                  {/* AFRIKA */}
                  <path 
                    d="M 300 160 Q 390 150 425 210 T 435 290 T 395 365 T 315 230 Z" 
                    className="continent-shape"
                    style={{ 
                      fill: (selectedContinent === 'afrika' || hoveredContinent === 'afrika') ? 'rgba(249, 115, 22, 0.16)' : 'rgba(203, 213, 225, 0.45)',
                      stroke: (selectedContinent === 'afrika' || hoveredContinent === 'afrika') ? 'var(--color-rose)' : '#94a3b8',
                      cursor: 'pointer'
                    }}
                    onClick={() => {
                      setSelectedContinent('afrika');
                      setSelectedCountryId(null);
                    }}
                  />

                  {/* OSIYO */}
                  <path 
                    d="M 380 50 Q 560 20 690 70 T 680 185 T 520 225 T 400 145 Z" 
                    className="continent-shape"
                    style={{ 
                      fill: (selectedContinent === 'osiyo' || hoveredContinent === 'osiyo') ? 'rgba(234, 179, 8, 0.14)' : 'rgba(203, 213, 225, 0.45)',
                      stroke: (selectedContinent === 'osiyo' || hoveredContinent === 'osiyo') ? 'var(--color-amber)' : '#94a3b8',
                      cursor: 'pointer'
                    }}
                    onClick={() => {
                      setSelectedContinent('osiyo');
                      setSelectedCountryId(null);
                    }}
                  />

                  {/* AVSTRALIYALAR */}
                  <path 
                    d="M 555 265 Q 635 255 685 295 T 675 375 T 565 345 Z" 
                    className="continent-shape"
                    style={{ 
                      fill: (selectedContinent === 'avstraliya' || hoveredContinent === 'avstraliya') ? 'rgba(236, 72, 153, 0.16)' : 'rgba(203, 213, 225, 0.45)',
                      stroke: (selectedContinent === 'avstraliya' || hoveredContinent === 'avstraliya') ? 'var(--color-rose)' : '#94a3b8',
                      cursor: 'pointer'
                    }}
                    onClick={() => {
                      setSelectedContinent('avstraliya');
                      setSelectedCountryId(null);
                    }}
                  />

                  {/* CONTINENT NAME TEXT LABELS FOR DESIGN POLISH */}
                  <text x="140" y="100" fontSize="11" fontWeight="700" fill="#475569" opacity="0.6" pointerEvents="none">SHIMOLIY AMERIKA</text>
                  <text x="210" y="290" fontSize="11" fontWeight="700" fill="#475569" opacity="0.6" pointerEvents="none">JANUBIY AMERIKA</text>
                  <text x="320" y="90" fontSize="11" fontWeight="700" fill="#475569" opacity="0.6" pointerEvents="none">YEVROPA</text>
                  <text x="360" y="240" fontSize="11" fontWeight="700" fill="#475569" opacity="0.6" pointerEvents="none">AFRIKA</text>
                  <text x="530" y="100" fontSize="11" fontWeight="700" fill="#475569" opacity="0.6" pointerEvents="none">OSIYO</text>
                  <text x="610" y="315" fontSize="10" fontWeight="700" fill="#475569" opacity="0.6" pointerEvents="none">AVSTRALIYA</text>

                  {/* ACTIVE RE-MAPPED PINS */}
                  {filteredCountries.map((country) => {
                    const isSelected = selectedCountryId === country.id;
                    const cMeta = continents.find(c => c.id === country.continentId);
                    const color = cMeta ? cMeta.color : 'var(--color-primary)';
                    
                    return (
                      <g 
                        key={country.id}
                        className={`country-node ${isSelected ? 'selected' : ''}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedCountryId(country.id);
                        }}
                        onMouseEnter={() => setHoveredCountry(country)}
                        onMouseLeave={() => setHoveredCountry(null)}
                        transform={`translate(${country.x}, ${country.y})`}
                      >
                        {/* Dynamic pulsing concentric circular waves on selection */}
                        {isSelected && (
                          <circle r="18" className="node-pulse" />
                        )}
                        <circle r="10" fill="white" stroke="#64748b" strokeWidth="1" />
                        <circle 
                          r="6" 
                          className="node-pin"
                          style={{ fill: isSelected ? 'var(--color-rose)' : color }} 
                        />
                        
                        {/* Country short visual label slightly underneath */}
                        <text 
                          y="18" 
                          className="node-label"
                          style={{ 
                            fontSize: isSelected ? '10px' : '9px',
                            fontWeight: isSelected ? '800' : '600'
                          }}
                        >
                          {country.name}
                        </text>
                      </g>
                    );
                  })}
                </svg>

                {/* Left controls toolbar */}
                <div className="map-zoom-panel">
                  <button 
                    className="zoom-btn" 
                    title="Butun dunyoni koʻrsatish"
                    onClick={() => {
                      setSelectedContinent('dunyo');
                      setSelectedCountryId(null);
                    }}
                  >
                    <Globe size={18} />
                  </button>
                  <button 
                    className="zoom-btn"
                    title="Mamlakatlarni tozalash"
                    onClick={() => {
                      setSelectedCountryId(null);
                    }}
                  >
                    <RotateCcw size={16} />
                  </button>
                </div>

                <div 
                  style={{
                    position: 'absolute',
                    bottom: '16px',
                    right: '20px',
                    backgroundColor: 'rgba(15, 23, 42, 0.85)',
                    padding: '6px 12px',
                    borderRadius: 'var(--radius-sm)',
                    fontSize: '11px',
                    color: '#fff',
                    backdropFilter: 'blur(4px)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px'
                  }}
                >
                  <span style={{ display: 'inline-block', width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'var(--color-green)' }}></span>
                  Interaktiv rejim: Faol nuqtani bosing
                </div>
              </div>

              {/* RIGHT DETAILS PANEL CONTAINER */}
              <aside className="infopanel-container" id="details_sidebar">
                {activeCountry ? (
                  <div>
                    {/* Active country exists */}
                    <div className="country-detail-header">
                      <div className="country-title-area">
                        <span className="continent-indicator">{activeCountry.continentName}</span>
                        <div className="country-flag-title">
                          <span className="country-flag-symbol">{activeCountry.flag}</span>
                          <h2 className="country-name-text">{activeCountry.name}</h2>
                        </div>
                      </div>
                    </div>

                    <div className="country-image-frame">
                      <img 
                        src={activeCountry.imageUrl} 
                        alt={activeCountry.name} 
                        className="country-image"
                        referrerPolicy="no-referrer"
                      />
                      <div 
                        style={{
                          position: 'absolute',
                          bottom: '0',
                          left: '0',
                          right: '0',
                          background: 'linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 100%)',
                          padding: '10px 14px',
                          color: '#fff',
                          fontSize: '12px',
                          fontWeight: '500'
                        }}
                      >
                        Poytaxti: {activeCountry.capital}
                      </div>
                    </div>

                    {/* Stat Items Grid */}
                    <div className="stats-card-grid">
                      <div className="stat-card">
                        <span className="stat-card-label">Poytaxt</span>
                        <span className="stat-card-value" style={{ color: 'var(--color-primary)' }}>
                          {activeCountry.capital}
                        </span>
                        <span className="stat-card-sub">Bosh shahar</span>
                      </div>
                      
                      <div className="stat-card">
                        <span className="stat-card-label">Aholi</span>
                        <span className="stat-card-value">
                          {formatPopulation(activeCountry.population)}
                        </span>
                        <span className="stat-card-sub">Mamlakat nufusi</span>
                      </div>

                      <div className="stat-card">
                        <span className="stat-card-label">Umumiy Maydon</span>
                        <span className="stat-card-value">
                          {activeCountry.area.toLocaleString('uz-UZ')} km²
                        </span>
                        <span className="stat-card-sub">Yer maydoni</span>
                      </div>

                      <div className="stat-card">
                        <span className="stat-card-label">Rasmiy til</span>
                        <span className="stat-card-value" style={{ fontSize: '13px' }}>
                          {activeCountry.language}
                        </span>
                        <span className="stat-card-sub">Muloqot tili</span>
                      </div>
                    </div>

                    {/* Qiziqarli Fakt Section with custom banner */}
                    <div className="fact-section-card">
                      <div className="fact-section-header">
                        <Sparkles size={16} />
                        <span>Bilasizmi? (Qiziqarli fakt)</span>
                      </div>
                      <p className="fact-section-body">
                        {activeCountry.funFact}
                      </p>
                    </div>

                    {/* Fun statistics comparison trigger links */}
                    <div style={{ marginTop: '16px', padding: '12px', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--color-primary-soft)', border: '1px solid var(--color-primary-light)' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px', fontWeight: '700', color: 'var(--color-primary)', marginBottom: '4px' }}>
                        <TrendingUp size={14} />
                        Taqqoslash
                      </div>
                      <p style={{ fontSize: '11px', color: 'var(--color-text-muted)', lineHeight: '1.4' }}>
                        Bu davlat {activeCountry.continentName} hududining muhim boʻlagi boʻlib, dunyo maydonining taxminan {((activeCountry.area / 148940000) * 100).toFixed(4)}% qismini tashkil etadi.
                      </p>
                    </div>

                  </div>
                ) : (
                  // Show continent general metadata overview
                  <div className="continent-overview-box">
                    <div className="continent-overview-title">
                      {activeContinentMeta.name}
                    </div>
                    
                    <p className="continent-overview-desc">
                      {activeContinentMeta.description}
                    </p>

                    <div className="continent-info-list">
                      <div className="continent-info-item">
                        <span className="continent-info-label">Aholisi</span>
                        <span className="continent-info-val">{activeContinentMeta.population}</span>
                      </div>
                      <div className="continent-info-item">
                        <span className="continent-info-label">Umumiy Maydoni</span>
                        <span className="continent-info-val">{activeContinentMeta.area}</span>
                      </div>
                      <div className="continent-info-item">
                        <span className="continent-info-label">Eng baland choʻqqi</span>
                        <span className="continent-info-val" style={{ color: 'var(--color-amber)' }}>{activeContinentMeta.highestPoint}</span>
                      </div>
                      <div className="continent-info-item">
                        <span className="continent-info-label">Eng uzun daryo</span>
                        <span className="continent-info-val" style={{ color: 'var(--color-primary)' }}>{activeContinentMeta.longestRiver}</span>
                      </div>
                    </div>

                    <div style={{ marginTop: '15px', padding: '16px', borderRadius: 'var(--radius-md)', background: 'linear-gradient(135deg, var(--color-primary-soft) 0%, rgba(255,255,255,1) 100%)', border: '1px solid var(--color-primary-light)', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <Compass className="text-primary" size={16} />
                        <strong style={{ fontSize: '13px', color: 'var(--color-dark)' }}>Qidiruv natijalari</strong>
                      </div>
                      <p style={{ fontSize: '12px', color: 'var(--color-text-muted)' }}>
                        Hozirgi vaqtda jami <strong>{filteredCountries.length} ta</strong> mamlakat xaritada faol koʻrinishga ega. Tanlash uchun ulardan birini bosing.
                      </p>
                      
                      {/* Flex links of available countries for immediate interaction */}
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', maxHeight: '120px', overflowY: 'auto', padding: '2px' }}>
                        {filteredCountries.map(c => (
                          <button
                            key={c.id}
                            onClick={() => setSelectedCountryId(c.id)}
                            style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '4px',
                              padding: '4px 8px',
                              border: '1px solid var(--border-light)',
                              borderRadius: 'var(--radius-sm)',
                              backgroundColor: '#fff',
                              fontSize: '11px',
                              fontWeight: '500',
                              cursor: 'pointer',
                              transition: 'var(--transition-fast)'
                            }}
                            onMouseEnter={(e) => {
                              e.currentTarget.style.borderColor = 'var(--color-primary)';
                              e.currentTarget.style.backgroundColor = 'var(--color-primary-soft)';
                            }}
                            onMouseLeave={(e) => {
                              e.currentTarget.style.borderColor = 'var(--border-light)';
                              e.currentTarget.style.backgroundColor = '#fff';
                            }}
                          >
                            <span>{c.flag}</span>
                            <span>{c.name}</span>
                          </button>
                        ))}
                      </div>
                    </div>

                  </div>
                )}
              </aside>

            </div>
          )}


          {/* ------------------- VIEW 2: TRIVIA GEOGRAPHY QUIZ ------------------- */}
          {currentView === 'quiz' && (
            <div className="quiz-main-container" id="quiz_view_flow">
              <div className="quiz-card">
                
                {/* 1. WELCOME SCREEN STATE */}
                {!quizStarted && (
                  <div className="quiz-welcome">
                    <div className="quiz-icon-frame">
                      🏆
                    </div>
                    <h2 className="quiz-welcome-title">Geografik Kognitiv Viktorina</h2>
                    <p className="quiz-welcome-desc">
                      Ushbu viktorina orqali siz sayyoramiz haqidagi bilimingizni sinab koʻrasiz. Har bir savolga javob berish uchun sizda 15 soniya vaqt bor!
                    </p>

                    <div className="quiz-stats-row">
                      <div className="quiz-stat-item">
                        <span className="quiz-stat-item-num" style={{ color: 'var(--color-primary)' }}>6 ta</span>
                        <span className="quiz-stat-item-label">Savollar</span>
                      </div>
                      <div className="quiz-stat-item">
                        <span className="quiz-stat-item-num" style={{ color: 'var(--color-amber)' }}>15 soniya</span>
                        <span className="quiz-stat-item-label">Cheklov</span>
                      </div>
                      <div className="quiz-stat-item">
                        <span className="quiz-stat-item-num" style={{ color: 'var(--color-green)' }}>+10 ball</span>
                        <span className="quiz-stat-item-label">Toʻgʻri javobga</span>
                      </div>
                    </div>

                    <button 
                      className="quiz-start-btn"
                      onClick={handleStartQuiz}
                    >
                      Boshlash
                    </button>
                  </div>
                )}

                {/* 2. PLAYING QUESTIONS STATE */}
                {quizStarted && !quizCompleted && (
                  <div>
                    <div className="quiz-play-header">
                      <span className="quiz-progress-indicator">
                        Savol {currentQuestionIndex + 1} / {quizQuestions.length}
                      </span>
                      <div className="stat-badge" style={{ 
                        backgroundColor: quizTimeLeft <= 5 ? 'var(--color-rose-light)' : 'var(--color-primary-soft)',
                        color: quizTimeLeft <= 5 ? 'var(--color-rose)' : 'var(--color-primary)',
                        borderColor: quizTimeLeft <= 5 ? '#fecdd3' : 'var(--color-primary-light)'
                      }}>
                        <Clock size={14} />
                        <span>{quizTimeLeft} s qoldi</span>
                      </div>
                    </div>

                    {/* Progress visual timer bar */}
                    <div className="quiz-timer-bar-container">
                      <div 
                        className="quiz-timer-bar" 
                        style={{ 
                          width: `${(quizTimeLeft / 15) * 100}%`,
                          backgroundColor: quizTimeLeft <= 5 ? 'var(--color-rose)' : 'var(--color-primary)'
                        }}
                      />
                    </div>

                    {/* Question representation */}
                    <div className="quiz-question-box">
                      <h3 className="quiz-question-text">
                        {quizQuestions[currentQuestionIndex].question}
                      </h3>
                    </div>

                    {/* Options list */}
                    <div className="quiz-options-list">
                      {quizQuestions[currentQuestionIndex].options.map((option, idx) => {
                        const isCorrectAnswer = option === quizQuestions[currentQuestionIndex].correctAnswer;
                        const isChosenAnswer = option === selectedAnswer;
                        
                        let optionClass = '';
                        if (quizAnswered) {
                          if (isCorrectAnswer) {
                            optionClass = 'correct';
                          } else if (isChosenAnswer) {
                            optionClass = 'incorrect';
                          }
                        } else if (isChosenAnswer) {
                          optionClass = 'selected';
                        }

                        return (
                          <button
                            key={idx}
                            className={`quiz-option-btn ${optionClass}`}
                            onClick={() => handleSelectQuizAnswer(option)}
                            disabled={quizAnswered}
                          >
                            <span>{option}</span>
                            {quizAnswered && isCorrectAnswer && (
                              <CheckCircle size={16} style={{ color: 'var(--color-green)' }} />
                            )}
                            {quizAnswered && isChosenAnswer && !isCorrectAnswer && (
                              <XCircle size={16} style={{ color: 'var(--color-rose)' }} />
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {/* Question Feed-back details if answered */}
                    {quizAnswered && (
                      <div className="quiz-feedback-box">
                        <div className={`quiz-feedback-status ${selectedAnswer === quizQuestions[currentQuestionIndex].correctAnswer ? 'correct' : 'incorrect'}`}>
                          {selectedAnswer === quizQuestions[currentQuestionIndex].correctAnswer ? (
                            <>🎉 Barakalla! Toʻgʻri javob!</>
                          ) : selectedAnswer === '' ? (
                            <>⏳ Afsuski, vaqtingiz tugadi!</>
                          ) : (
                            <>❌ Notoʻgʻri javob...</>
                          )}
                        </div>
                        <p className="quiz-feedback-explanation">
                          {quizQuestions[currentQuestionIndex].explanation}
                        </p>
                      </div>
                    )}

                    {/* Continue layout button */}
                    {quizAnswered && (
                      <div className="quiz-next-row">
                        <button 
                          className="quiz-next-btn"
                          onClick={handleNextQuizQuestion}
                        >
                          {currentQuestionIndex + 1 === quizQuestions.length ? 'Natijalarni koʻrish' : 'Keyingi savol'}
                        </button>
                      </div>
                    )}

                  </div>
                )}

                {/* 3. SHOW RESULTS STATE */}
                {quizCompleted && (
                  <div className="quiz-results-container">
                    <div className="quiz-score-circle">
                      <span className="score-num">{quizScore}</span>
                      <span className="score-total">/ {quizQuestions.length}</span>
                    </div>

                    <h3 className="quiz-results-headline">
                      {quizScore === quizQuestions.length ? 'Siz mutloq chempionsiz! 🌟' :
                       quizScore >= 4 ? 'Ajoyib natija! 🎓' :
                       quizScore >= 2 ? 'Yomon emas, yanada koʻproq oʻrganing! 📚' : 'Geografiyani biroz takrorlashingiz kerak! 🧭'}
                    </h3>

                    <p className="quiz-results-feedback">
                      Siz savollarning <strong>{quizScore} tasiga</strong> toʻgʻri javob berdingiz va sayyoramiz boʻylab bilim sayohatingizni muvaffaqiyatli yakunladingiz.
                    </p>

                    <div className="quiz-action-buttons">
                      <button 
                        className="quiz-start-btn"
                        onClick={handleStartQuiz}
                      >
                        Qayta urinish
                      </button>
                      <button 
                        className="quiz-btn-secondary"
                        onClick={() => setCurrentView('map')}
                      >
                        Xaritaga qaytish
                      </button>
                    </div>
                  </div>
                )}

              </div>
            </div>
          )}


          {/* ------------------- VIEW 3: GEOGRAPHY FACTS EXPLORER ------------------- */}
          {currentView === 'facts' && (
            <div className="facts-main-container" id="facts_view_flow">
              
              <div className="facts-header-row">
                <h2 className="facts-headline">Ilmiy Geografik Faktlar</h2>
                <p className="facts-subline">
                  Yer sayyorasidagi eng gʻaroyib hodisalar, sirlar va tabiat moʻjizalari bilan tanishing.
                </p>
              </div>

              {/* Categorical filters bar */}
              <div className="facts-filter-bar">
                {factCategories.map((category) => (
                  <button
                    key={category}
                    className={`fact-chip ${selectedFactCategory === category ? 'active' : ''}`}
                    onClick={() => setSelectedFactCategory(category)}
                  >
                    {category}
                  </button>
                ))}
              </div>

              {/* Grid of cards */}
              <div className="facts-grid">
                {filteredFactsList.map((fact) => (
                  <div key={fact.id} className="fact-display-card">
                    <span className={`fact-card-category-badge ${fact.category}`}>
                      {fact.category}
                    </span>
                    <h3 className="fact-card-headline">
                      {fact.title}
                    </h3>
                    <p className="fact-card-text">
                      {fact.text}
                    </p>
                    <div className="fact-card-decor">
                      {fact.icon}
                    </div>
                  </div>
                ))}
              </div>

              {/* General informative footer prompt inside page */}
              <div style={{ marginTop: '36px', padding: '20px', borderRadius: 'var(--radius-lg)', backgroundColor: 'var(--color-white)', border: '1px solid var(--border-light)', display: 'flex', gap: '20px', alignItems: 'center' }}>
                <div style={{ fontSize: '42px', opacity: 0.9 }}>💡</div>
                <div>
                  <h4 style={{ fontWeight: '700', fontSize: '15px', color: 'var(--color-dark)', marginBottom: '4px' }}>Buni bilasizmi?</h4>
                  <p style={{ fontSize: '13px', color: 'var(--color-text-muted)', lineHeight: '1.5' }}>
                    Qatmandudagi milliy arxeologiya instituti ma’lumotlariga koʻra, tektonik harakatlar sababli Everest togʻi har yili taxminan 4 millimetrga oʻsib bormoqda va shimoliy-sharqiy tomonga siljimoqda!
                  </p>
                </div>
              </div>

            </div>
          )}

        </main>
      </div>

      {/* FOOTER BAR (With factual animated ticker and metadata) */}
      <footer className="app-footer" id="footer_section">
        <div className="footer-ticker">
          <span className="ticker-highlight">
            <span className="ticker-circle" />
            Dunyo Yangiliklari:
          </span>
          <span className="ticker-message">
            {facts[tickerFactIndex].title} — {facts[tickerFactIndex].text}
          </span>
        </div>
        
        <div className="footer-meta">
          <span>Tizim: ONLAYN</span>
          <span>Sana: 2026-05-20</span>
        </div>
      </footer>

    </div>
  );
}
