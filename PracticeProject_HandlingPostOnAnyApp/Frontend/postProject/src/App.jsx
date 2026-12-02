import React from 'react';
import Feed from './components/Feed';
import { Routes, Route } from 'react-router-dom';
import Post from './components/Post';


const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Post />} />
      <Route path="/Feed" element={<Feed />} />
    </Routes>
  );
};

export default App;