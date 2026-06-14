import logo from './logo.svg';
import './App.css';
import HookUseState from './HookUseState';
import HookUseEffect from './HookUseEffect';
import HookUseContext from './HookUseContext';
import GlobalConextB from './GlobalConextB';
import HookUseReducer from './HookUseReducer';
import HookUseRef from './HookUseRef';
import HookUseCallBack from './HookUseCallBack';
import HookUseMemo from './HookUseMemo';
import TestCustomHook from './TestCustomHook';
import RouteNagationLinks from './RouteNavigationLinks';
import MainPublicPrivate from './MainPublicPrivate';
import RouteNavigation from './RouteNavigation';
import NavigationLinks from './NavigationLinks';
import { AuthProvider } from './LoginAuth';
import Navbar from './Navbar';
import { Route, Router, Routes } from 'react-router-dom';
import HomePage from './HomePage';
import AboutPage from './AboutPage';

function App() {
  return (
       <AuthProvider>
   
        <Navbar/>
        <NavigationLinks/>     
    
       </AuthProvider>   
  
  );
}

export default App;
