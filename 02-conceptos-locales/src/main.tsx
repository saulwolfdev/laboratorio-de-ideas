import {createRoot} from 'react-dom/client';
import App from './App';
import Taller from './Taller';
import './style.css';
createRoot(document.getElementById('root')!).render(
  new URLSearchParams(location.search).has('tokens') ? <Taller/> : <App/>
);
