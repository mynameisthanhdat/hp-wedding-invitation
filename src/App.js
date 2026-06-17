import { useState } from 'react';
import { HashRouter, Routes, Route, Navigate, useSearchParams } from 'react-router-dom';
import InvitationCard from './InvitationCard';
import WeddingPage from './WeddingPage';
import ceremonies from './ceremonies';
import './App.css';

function CeremonyApp({ ceremonyId }) {
  const [searchParams] = useSearchParams();
  const [page, setPage] = useState('invitation');
  const rawName = searchParams.get('name');
  const guestName = rawName || 'Quý Khách';
  const ceremony = ceremonies[ceremonyId];

  return (
    <div className="app">
      {page === 'invitation' ? (
        <InvitationCard
          guestName={guestName}
          ceremony={ceremony}
          onOpen={() => setPage('wedding')}
        />
      ) : (
        <WeddingPage guestName={guestName} ceremony={ceremony} />
      )}
    </div>
  );
}

function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/thanh-hon" element={<CeremonyApp ceremonyId="thanh-hon" />} />
        <Route path="/vu-quy" element={<CeremonyApp ceremonyId="vu-quy" />} />
        <Route path="*" element={<Navigate to="/thanh-hon" replace />} />
      </Routes>
    </HashRouter>
  );
}

export default App;
