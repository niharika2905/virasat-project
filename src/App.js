import React from 'react';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
import { ScrollProvider } from './ScrollContext'; // Import the ScrollProvider
import Header from './components/Header';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import Shopping from './pages/Shopping';
import Wishlist from './pages/Wishlist';
import Reviews from './pages/Reviews';


function App() {
  return (
    <ScrollProvider>
      <Router>
        <Header />
        <Switch>
          <Route exact path="/" component={HomePage} />
          <Route path="/login" component={LoginPage} />
          <Route path="/Wishlist" component={Wishlist} />
          <Route path="/shopping" component={Shopping} />
          <Route path="/Reviews" component={Reviews} />
          
        </Switch>
      </Router>
    </ScrollProvider>
  );
}

export default App;
