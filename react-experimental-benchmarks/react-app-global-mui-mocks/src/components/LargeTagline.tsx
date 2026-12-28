import { Typography } from '@mui/material';

export interface LargeTaglineProps {
  text?: string;
}

export function LargeTagline({ text = 'LargeTagline' }: LargeTaglineProps) {
  return <Typography>{text}</Typography>;
}
