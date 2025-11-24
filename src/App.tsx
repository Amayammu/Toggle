import { ThemeProvider } from './context/ThemeContext';
import { Header } from './components/Header/Header';
import { Content } from './components/Content/Content';
import { CssBaseline } from '@mui/material';

function App() {
  return (
    <ThemeProvider>
      <CssBaseline />
      <Header />
      <Content />
    </ThemeProvider>
  );
}

export default App;

