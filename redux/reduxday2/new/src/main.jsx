import React from 'react'
import ReactDOM from 'react-dom/client';
import{Provider} from "react-redux";
import Srtore from "./Redux/Store.js";
import './index.css'
import App from './App.jsx'

ReactDOM.createRoot(document.getElementById('root')).render(
  <Provider store={Srtore}>
    <App />
  </Provider>
)
