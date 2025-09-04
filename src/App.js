//import logo from './logo.svg';
import './App.css';
import Login from './components/Login';
import { AuthProvider } from './context/AuthContext';
import 'bootstrap/dist/css/bootstrap.min.css';
import ThemeProvider from './context/Theme';
//import { CartProvider } from './context/CartContext';
//import Shop from './components/Shop';

function App() {
  return (
<>

<ThemeProvider>

   <AuthProvider>
    <Login/>
   </AuthProvider>
</ThemeProvider>
    
</>
  );
}

export default App;
