
import React, { useState } from 'react';
import { Screen, Route } from './types';
import { MobileLayout, BottomNav } from './components/Layout';
import { OnboardingView } from './components/screens/OnboardingView';
import { HomeView } from './components/screens/HomeView';
import { RouteDetailView } from './components/screens/RouteDetailView';
import { BookingView } from './components/screens/BookingView';
import { ConfirmationView } from './components/screens/ConfirmationView';
import { ProfileView } from './components/screens/ProfileView';
import { TrackingView } from './components/screens/TrackingView';
import { TicketsView } from './components/screens/TicketsView';
import { RewardsView } from './components/screens/RewardsView';
import { AnimatePresence, motion } from 'framer-motion';

const ROUTES: Route[] = [
  { id: '1', name: 'Downtown Hyperloop', type: 'hyper', price: '$12.50', time: '8 mins', color: '#3b82f6' },
  { id: '2', name: 'Sky-Port Drone', type: 'drone', price: '$24.00', time: '14 mins', color: '#a855f7' },
  { id: '3', name: 'West-Side Shuttle', type: 'shuttle', price: '$4.50', time: '22 mins', color: '#10b981' },
];

const App: React.FC = () => {
  const [currentScreen, setCurrentScreen] = useState<Screen>('onboarding');
  const [selectedRoute, setSelectedRoute] = useState<Route>(ROUTES[0]);

  const navigate = (screen: Screen) => {
    setCurrentScreen(screen);
  };

  const handleRouteSelect = (route: Route) => {
    setSelectedRoute(route);
    navigate('details');
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 'onboarding':
        return <OnboardingView onComplete={() => navigate('home')} />;
      case 'home':
        return <HomeView routes={ROUTES} onSelect={handleRouteSelect} onProfileClick={() => navigate('profile')} />;
      case 'details':
        return <RouteDetailView route={selectedRoute} onBook={() => navigate('booking')} />;
      case 'booking':
        return <BookingView route={selectedRoute} onConfirm={() => navigate('confirmation')} />;
      case 'confirmation':
        return <ConfirmationView onDone={() => navigate('home')} />;
      case 'profile':
        return <ProfileView onBack={() => navigate('home')} />;
      case 'tracking':
        return <TrackingView />;
      case 'tickets':
        return <TicketsView />;
      case 'rewards':
        return <RewardsView />;
      default:
        return <HomeView routes={ROUTES} onSelect={handleRouteSelect} onProfileClick={() => navigate('profile')} />;
    }
  };

  return (
    <MobileLayout>
      <AnimatePresence mode="wait">
        <motion.div
          key={currentScreen}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
          className="h-full"
        >
          {renderScreen()}
        </motion.div>
      </AnimatePresence>
      {currentScreen !== 'onboarding' && currentScreen !== 'confirmation' && (
        <BottomNav active={currentScreen} onNavigate={navigate} />
      )}
    </MobileLayout>
  );
};

export default App;
