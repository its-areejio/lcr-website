import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import HomePageWeb from './pages/HomePageWeb';
function App() {
  return (
    <BrowserRouter>
        <Routes>
			<Route path="/" element={<HomePageWeb />} />
			<Route path="/HomePageWeb" element={<HomePageWeb />} />
        </Routes>
    </BrowserRouter>
  );
}
export default App;