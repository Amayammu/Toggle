// cspell:ignore thememode
import { styled } from '@mui/material/styles';
import { AppBar, Toolbar, Typography, IconButton } from '@mui/material';
import { ThemedProps } from '../../types/theme.types';
import { colors, shadows, transitions } from '../../theme/theme.config';

export const StyledAppBar = styled(AppBar)<ThemedProps>(({ thememode }) => ({
  backgroundColor: thememode === 'light' ? colors.light.primary : colors.dark.surfaceDark,
  transition: transitions.backgroundColor,
  boxShadow: thememode === 'light' ? shadows.light.small : shadows.dark.small,
}));

export const StyledToolbar = styled(Toolbar)({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  padding: '0 24px',
  minHeight: '64px',
});

export const StyledTitle = styled(Typography)<ThemedProps>(({ thememode }) => ({
  fontWeight: 700,
  fontSize: '1.5rem',
  color: thememode === 'light' ? colors.light.surface : colors.dark.text.light,
  letterSpacing: '0.5px',
  textTransform: 'uppercase',
  flexGrow: 1,
}));

export const StyledIconButton = styled(IconButton)<ThemedProps>(({ thememode }) => ({
  color: thememode === 'light' ? colors.light.surface : colors.dark.accent,
  transition: transitions.all,
  '&:hover': {
    backgroundColor: thememode === 'light' ? colors.light.hover : colors.dark.hover,
    transform: 'rotate(180deg)',
  },
}));

