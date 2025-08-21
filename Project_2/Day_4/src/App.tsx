// import './App.css'
// import { Button } from './components/ui/button'

// function App() {

//   return (
//     <div>I am a programmer
//       <Button variant="destructive">click me</Button>
//     </div>
//   )
// }

// export default App

// import './App.css';
// import { BrowserRouter} from 'react-router-dom';
// import Layout from './components/layout';
// function App() {
//   return (
//     <Layout>
//       I am a programmer
//     </Layout>
//   );
// }

// export default App;


import './App.css';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Layout from './components/layout';
import { ThemeProvider } from './context/theme-provide';
import WeatherDashborad from './pages/weather-dashborad';
import CityPage from './pages/city-page';
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

const queryClient = new QueryClient(
  {
    defaultOptions: {
      queries: {
        staleTime: 5 * 60 * 1000,
        gcTime: 10 * 60 * 1000,
        retry: false,
        refetchOnWindowFocus: false
      },
    },
  }
);
function App() {
  return (
    <QueryClientProvider client={queryClient}>
    <BrowserRouter>
      <ThemeProvider defaultTheme="dark">
        <Layout>
         <Routes>
          <Route path="/" element={<WeatherDashborad/>}/>
          <Route path="/city/:cityName" element={<CityPage/>}/>
         </Routes>
        </Layout>
      </ThemeProvider>
    </BrowserRouter>
    <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  );
}

export default App;
