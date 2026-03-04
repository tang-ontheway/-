import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import HomeSimple from './pages/HomeSimple';
import HomeBasic from './pages/HomeBasic';
import HomeTest from './pages/HomeTest';
import HomeNew from './pages/HomeNew';
import Form from './pages/Form';
import FormBasic from './pages/FormBasic';
import Result from './pages/Result';
import Test from './pages/Test';

import MajorSelection from './pages/MajorSelection';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<MajorSelection />} />
        <Route path="/home" element={<Home />} />
        <Route path="/simple" element={<HomeSimple />} />
        <Route path="/hometest" element={<HomeTest />} />
        <Route path="/homenew" element={<HomeNew />} />
        <Route path="/form" element={<Form />} />
        <Route path="/formbasic" element={<FormBasic />} />
        <Route path="/result" element={<Result />} />
        <Route path="/test" element={<Test />} />
      </Routes>
    </Router>
  );
}

export default App;
