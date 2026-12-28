import { Typography } from '@mui/material';

export interface SoftTaglineProps {
  text?: string;
}

export function SoftTagline({ text = 'SoftTagline' }: SoftTaglineProps) {
  return <Typography>{text}</Typography>;
}
