import { Typography } from '@mui/material';

export interface FloatingPrefaceProps {
  text?: string;
}

export function FloatingPreface({ text = 'FloatingPreface' }: FloatingPrefaceProps) {
  return <Typography>{text}</Typography>;
}
