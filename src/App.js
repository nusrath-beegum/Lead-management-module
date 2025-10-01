import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Provider } from 'react-redux';
import { store } from './store/Store.js';
import LeadForm from './components/LeadForm';
import LeadList from './components/LeadList';

function App() {
  return (
    <Provider store={store}>
      <Router>
        <div className="min-h-screen bg-gray-100">
          <Routes>
            <Route path="/" element={<LeadForm />} />
            <Route path="/leads" element={<LeadList />} />
          </Routes>
        </div>
      </Router>
    </Provider>
  );
}

export default App;