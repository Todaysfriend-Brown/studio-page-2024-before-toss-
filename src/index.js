import React from 'react';
import ReactDOM from 'react-dom/client';
import './style.css';
import App from './App';
import { RenderAfterNavermapsLoaded } from "react-naver-maps";


const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <RenderAfterNavermapsLoaded ncpClientId={"ty08pkwidx"}>
      <App />
    </RenderAfterNavermapsLoaded>
  </React.StrictMode>
);

// ReactDOM.render(
//   <React.StrictMode>
//     <App />
//   </React.StrictMode>,
//   document.getElementById("root")
// );

