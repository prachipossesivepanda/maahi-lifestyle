import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MaahiMoments from './MaahiMoments';
import TBYB from './tbyb/tbyb';
import Original from './original/original';
import Creative from './creative/creative';
import Escape from './Escape/escape';
import AfterHours from './afterhours/After';
import Unwind from './unwind/unwind';
import Celebration from './celebration/celebration';

const TBYBApp = () => {
  return (
    <Router>
      <div className="TBYBApp">
        <Routes>
          {/* Main TBYB page */}
          <Route path="/" element={<TBYB />} />

          {/* Try Before You Buy subpages */}
          <Route path="/original" element={<Original />} />
          <Route path="/creative" element={<Creative />} />
          <Route path="/escape" element={<Escape />} />
          <Route path="/after-hours" element={<AfterHours />} />
          <Route path="/unwind" element={<Unwind />} />
          <Route path="/celebration" element={<Celebration />} />

          {/* Optional: your Maahi Moments page */}
          <Route path="/moments" element={<MaahiMoments />} />
        </Routes>
      </div>
    </Router>
  );
};

export default TBYBApp;
