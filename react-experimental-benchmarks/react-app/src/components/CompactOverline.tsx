import { Typography } from '@mui/material';

export interface CompactOverlineProps {
  text?: string;
}

export function CompactOverline({ text = 'CompactOverline' }: CompactOverlineProps) {
  return <Typography>{text}</Typography>;
}
