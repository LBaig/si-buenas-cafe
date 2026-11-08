import React from 'react';
import ReactDOM from 'react-dom/client';
import 'bootstrap/dist/css/bootstrap.min.css';
import './styles/variables.css';
import './styles/base.css';
import './styles/photo.css';
import './styles/navbar.css';
import './styles/hero.css';
import './styles/favorites.css';
import './styles/menu.css';
import './styles/story.css';
import './styles/visit.css';
import './styles/footer.css';
import App from './App.jsx';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
