import React, { useEffect } from 'react';
import 'primereact/resources/themes/lara-light-indigo/theme.css';
// import 'primereact/resources/themes/arya-red/theme.css';   // red dark theme
import 'primereact/resources/primereact.min.css';
import 'primeicons/primeicons.css';
import 'primeflex/primeflex.css';
import './styles/layout/layout.scss';
import { Provider } from 'react-redux';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { PrimeReactProvider } from 'primereact/api';
import { store } from './store';

// Layout + Dashboard pages
import Layout from './components/layout/Layout';
import Dashboard from './components/dashboard/Dashboard';
import Incidents from './components/dashboard/Incidents';
import Personnel from './components/dashboard/Personnel';

// Auth
import RequireAuth from './components/RequireAuth';
import LoginPage from './pages/Login';
import Equipment from './components/dashboard/Equipment';
import Stations from './components/Stations';
import Maps from './components/Maps';
import GearInspections from './components/GearInspections';
import Hydrants from './components/Hydrants';
import Preplans from './components/Preplans';
import Reports from './components/Reports';
import Training from './components/Training';
import Scheduling from './components/Scheduling';
import UserManagement from './components/Users';
import SystemSettings from './components/SystemSettings';
import FranchisePage from './components/Franchise/index.tsx';
import CorporatesPage from './components/Corporates/index.tsx';


// Theme loader
const ThemeInitializer: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    useEffect(() => {
        const savedTheme = localStorage.getItem('theme') || 'lara-light-indigo';
        const savedColorScheme = localStorage.getItem('colorScheme') || 'light';

        if (savedColorScheme === 'dark') {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }

        console.log('Initializing theme:', savedTheme);
    }, []);

    return <>{children}</>;
};

const App: React.FC = () => {
    return (
        <Provider store={store}>
            <PrimeReactProvider>
                <ThemeInitializer>
                    <>
                        <Routes>
                            {/* Public route: Login at root */}
                            <Route path="/" element={<LoginPage />} />

                            {/* Protected routes inside Layout */}
                            {/* <Route element={<RequireAuth />}> */}
                            <Route >
                                <Route element={<Layout />}>
                                    <Route path="/dashboard" element={<Dashboard />} />
                                    <Route path="/incidents" element={<Incidents />} />
                                    <Route path="/personnel" element={<Personnel />} />
                                        {/* Operations */}
                                        <Route path="/franchise" element={<FranchisePage />} />
                                        <Route path="/corporate" element={<CorporatesPage />} />
                                        <Route path="/equipment" element={<Equipment />} />
                                        <Route path="/stations" element={<Stations />} />
                                        <Route path="/equipment/gear" element={<GearInspections />} />

                                        {/* Resources */}
                                        <Route path="/maps" element={<Maps />} />
                                        <Route path="/hydrants" element={<Hydrants />} />
                                        <Route path="/preplans" element={<Preplans />} />

                                        {/* Administration */}
                                        <Route path="/reports" element={<Reports />} />
                                        <Route path="/training" element={<Training />} />
                                        <Route path="/scheduling" element={<Scheduling />} />

                                        {/* Settings */}
                                        <Route path="/users" element={<UserManagement />} />
                                        <Route path="/settings" element={<SystemSettings />} />
                                </Route>
                            </Route>

                            {/* Catch-all: redirect to login */}
                            {/* <Route path="*" element={<LoginPage />} /> */}
                        </Routes>
                    </>
                </ThemeInitializer>
            </PrimeReactProvider>
        </Provider>
    );
};

export default App;
