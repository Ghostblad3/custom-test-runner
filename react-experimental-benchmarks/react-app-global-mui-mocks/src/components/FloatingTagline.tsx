import { Typography } from '@mui/material';

export interface FloatingTaglineProps {
  text?: string;
}

export function FloatingTagline({ text = 'FloatingTagline' }: FloatingTaglineProps) {
  return <Typography>{text}</Typography>;
}
