import { Typography } from '@mui/material';

export interface CompactTaglineProps {
  text?: string;
}

export function CompactTagline({ text = 'CompactTagline' }: CompactTaglineProps) {
  return <Typography>{text}</Typography>;
}
