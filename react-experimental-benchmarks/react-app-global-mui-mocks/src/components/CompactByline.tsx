import { Typography } from '@mui/material';

export interface CompactBylineProps {
  text?: string;
}

export function CompactByline({ text = 'CompactByline' }: CompactBylineProps) {
  return <Typography>{text}</Typography>;
}
