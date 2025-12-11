import { useState, useEffect } from 'react';
import { Page, PackingTrip } from './types';
import { storage } from './services/storage';
import { generatePackingList } from './services/ai';
import { LandingPage } from './pages/LandingPage';
import { PackingListPage } from './pages/PackingListPage';
import { SuggestionsPage } from './pages/SuggestionsPage';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('landing');
  const [trip, setTrip] = useState<PackingTrip | null>(null);

  useEffect(() => {
    const savedTrip = storage.getTrip();
    if (savedTrip) {
      setTrip(savedTrip);
      setCurrentPage('packing-list');
    }
  }, []);

  const handleGenerateList = async (destination: string) => {
    const items = await generatePackingList(destination);
    const newTrip: PackingTrip = {
      destination,
      items,
      passportLocation: '',
      createdAt: new Date().toISOString(),
    };
    setTrip(newTrip);
    storage.saveTrip(newTrip);
    setCurrentPage('packing-list');
  };

  const handleToggleItem = (id: string) => {
    if (!trip) return;

    const updatedItems = trip.items.map(item =>
      item.id === id ? { ...item, checked: !item.checked } : item
    );

    const updatedTrip = { ...trip, items: updatedItems };
    setTrip(updatedTrip);
    storage.saveTrip(updatedTrip);
  };

  const handleUpdatePassport = (location: string) => {
    if (!trip) return;

    const updatedTrip = { ...trip, passportLocation: location };
    setTrip(updatedTrip);
    storage.updatePassportLocation(location);
  };

  const handleMarkPacked = (itemName: string) => {
    if (!trip) return;

    const updatedItems = trip.items.map(item =>
      item.name === itemName ? { ...item, checked: true } : item
    );

    const updatedTrip = { ...trip, items: updatedItems };
    setTrip(updatedTrip);
    storage.saveTrip(updatedTrip);
  };

  const handleStartOver = () => {
    storage.clearTrip();
    setTrip(null);
    setCurrentPage('landing');
  };

  if (currentPage === 'landing') {
    return <LandingPage onGenerate={handleGenerateList} />;
  }

  if (currentPage === 'suggestions' && trip) {
    return (
      <SuggestionsPage
        trip={trip}
        onMarkPacked={handleMarkPacked}
        onBack={() => setCurrentPage('packing-list')}
      />
    );
  }

  if (currentPage === 'packing-list' && trip) {
    return (
      <PackingListPage
        trip={trip}
        onToggleItem={handleToggleItem}
        onUpdatePassport={handleUpdatePassport}
        onViewSuggestions={() => setCurrentPage('suggestions')}
        onStartOver={handleStartOver}
      />
    );
  }

  return null;
}

export default App;
