// cspell:ignore thememode
import { useThemeToggle } from '../../hooks/useThemeToggle';
import { Brightness4, Brightness7 } from '@mui/icons-material';
import {
  StyledAppBar,
  StyledToolbar,
  StyledTitle,
  StyledIconButton,
} from './Header.styles';

export const Header = () => {
  const { theme, toggleTheme } = useThemeToggle();

  return (
    <StyledAppBar position="static" thememode={theme}>
      <StyledToolbar>
        <StyledTitle variant="h1" thememode={theme}>
          AI Intelligence Hub
        </StyledTitle>
        <StyledIconButton
          onClick={toggleTheme}
          thememode={theme}
          aria-label="toggle theme"
          size="large"
        >
          {theme === 'light' ? <Brightness4 /> : <Brightness7 />}
        </StyledIconButton>
      </StyledToolbar>
    </StyledAppBar>
  );
};

