import { useState } from 'react'
import './App.css'

function SizeButtons() {
  return (
    <div>
      <button>+</button>
      <button>-</button>
    </div>
  );
};

function GreetingDisplay() {
  const [isClicked, setIsClicked] = useState(false);

  const handleClick = () => {
    setIsClicked((isClicked) => !isClicked)
  }

  return (
    <div>
      <h2>Good Morning</h2>
    </div>
  );
};

function LanguageButtons() {
  const [activeLanguage, setActiveLanguage] = useState('English');

  return (
    <div>
      <button style={{ backgroundColor: activeLanguage === 'English' ? 'grey' : null }} onClick={() => setActiveLanguage('English')}>English</button>
      <button style={{ backgroundColor: activeLanguage === 'Spanish' ? 'grey' : null }} onClick={() => setActiveLanguage('Spanish')}>Spanish</button>
      <button style={{ backgroundColor: activeLanguage === 'Haitian Creole' ? 'grey' : null }} onClick={() => setActiveLanguage('Haitian Creole')}>Haitian Creole</button>
      <button style={{ backgroundColor: activeLanguage === 'Portuguese' ? 'grey' : null }} onClick={() => setActiveLanguage('Portuguese')}>Portuguese</button>
      <button style={{ backgroundColor: activeLanguage === 'French' ? 'grey' : null }} onClick={() => setActiveLanguage('French')}>French</button>
      <button style={{ backgroundColor: activeLanguage === 'Japanese' ? 'grey' : null }} onClick={() => setActiveLanguage('Japanese')}>Japanese</button>
    </div>
  );
};

function ThemeToggle() {
  return (
    <div>
      <button>Switch to Dark Mode</button>
    </div>
  );
};

function ClickHistory() {
  return (
    <div>
      <h3>History</h3>
      <ul>
        <li>English</li>
      </ul>
      <button>Clear History</button>
    </div>
  );
};

function App() {
  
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
      <ThemeToggle />
      <SizeButtons />
      <GreetingDisplay />
      <LanguageButtons />
      <ClickHistory />
    </div>
  );
};

export default App;

