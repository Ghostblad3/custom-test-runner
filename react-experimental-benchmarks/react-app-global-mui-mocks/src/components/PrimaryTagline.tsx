import { Typography } from '@mui/material';

export interface PrimaryTaglineProps {
  text?: string;
}

export function PrimaryTagline({ text = 'PrimaryTagline' }: PrimaryTaglineProps) {
  return <Typography>{text}</Typography>;
}
