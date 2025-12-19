import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import Registration from './pages/Registration';
import Products from './pages/Products';
// import { ThemeProvider } from './context/ThemeContext';
// import { RegistrationProvider } from './context/RegistrationContext';
// import { ProductProvider } from './context/ProductContext';

export default function App() {
  return (
    // <ThemeProvider>
      // <RegistrationProvider>
        // <ProductProvider>
          <BrowserRouter>
            <Routes>
              <Route path='/' element={<Dashboard />}>
                <Route index element={<div className='text-gray-900 dark:text-white text-center text-xl'>Welcome Dashboard</div>} />
                <Route path='registration' element={<Registration />} />
                <Route path='products' element={<Products />} />
              </Route>
            </Routes>
          </BrowserRouter>
        // </ProductProvider>
      // </RegistrationProvider>
    // </ThemeProvider>
  );
}
