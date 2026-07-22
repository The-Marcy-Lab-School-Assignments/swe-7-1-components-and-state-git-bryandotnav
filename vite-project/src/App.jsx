import { useState } from 'react'
import './App.css'

const MIN_FONT_SIZE = 12;
const MAX_FONT_SIZE = 72;
const LANGUAGES = ['English', 'Spanish', 'Haitian Creole', 'Portuguese', 'French', 'Japanese'];

function SizeButtons({ increaseFontSize, decreaseFontSize }) {
  return (
    <div>
      <button onClick={increaseFontSize}>+</button>
      <button onClick={decreaseFontSize}>-</button>
    </div>
  );
};

function GreetingDisplay({ language, fontSize, textColor }) {
  const greetings = {
    English: 'Good Morning',
    Spanish: 'Buenos Días',
    French: 'Bonjour',
    Portuguese: 'Bom Dia',
    'Haitian Creole': 'Bonjou',
    Japanese: 'おはようございます'
  }
  return (
    <div>
      <h2 style={{ fontSize: `${fontSize}px`, color: textColor }}>{greetings[language]}</h2>
    </div>
  );
};

function LanguageButtons({ activeLanguage, setActiveLanguage, addToHistory }) {

  function handleClick(language) {
    setActiveLanguage(language);
    addToHistory(language);
  }

  return (
    <div>
      {LANGUAGES.map((language) => (
        <button
          key={language}
          style={{ backgroundColor: activeLanguage === language ? 'grey' : null }}
          onClick={() => handleClick(language)}
        >
          {language}
        </button>
      ))}
    </div>
  );
};

function ThemeToggle({ isDarkMode, setIsDarkMode }) {
  return (
    <div>
      <button onClick={() => setIsDarkMode(!isDarkMode)}>
        {isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
      </button>
    </div>
  );
};

function ClickHistory({ history, clearHistory }) {
  return (
    <div>
      <h3>History</h3>
      {history.length === 0 ? <p>History appears here.</p> : history.map((language, index) => <p key={index}>{language}</p>)}
      <button onClick={clearHistory}>Clear History</button>
    </div>
  );
};

function App() {
  const [activeLanguage, setActiveLanguage] = useState('English');
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [fontSize, setFontSize] = useState(32);
  const [history, setHistory] = useState([]);

  function increaseFontSize() {
    setFontSize((prev) => Math.min(prev + 4, MAX_FONT_SIZE));
  }

  function decreaseFontSize() {
    setFontSize((prev) => Math.max(prev - 4, MIN_FONT_SIZE));
  }

  function addToHistory(language) {
    setHistory((prev) => [language, ...prev].slice(0, 5));
  }

  function clearHistory() {
    setHistory([]);
  }

  const backgroundColor = isDarkMode ? 'black' : 'white';
  const textColor = isDarkMode ? 'white' : 'black';

  return (
    <div style={{ backgroundColor, color: textColor, minHeight: '100vh' }}>
      <ThemeToggle isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} />
      <SizeButtons increaseFontSize={increaseFontSize} decreaseFontSize={decreaseFontSize} />
      <GreetingDisplay language={activeLanguage} fontSize={fontSize} textColor={textColor} />
      <LanguageButtons activeLanguage={activeLanguage} setActiveLanguage={setActiveLanguage} addToHistory={addToHistory} />
      <ClickHistory history={history} clearHistory={clearHistory} />
    </div>
  );
};

export default App;

