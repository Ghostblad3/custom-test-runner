import { Typography } from '@mui/material';

export interface CompactSummaryProps {
  text?: string;
}

export function CompactSummary({ text = 'CompactSummary' }: CompactSummaryProps) {
  return <Typography>{text}</Typography>;
}
