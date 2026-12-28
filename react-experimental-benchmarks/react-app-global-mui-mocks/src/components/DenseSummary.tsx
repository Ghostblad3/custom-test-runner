import { Typography } from '@mui/material';

export interface DenseSummaryProps {
  text?: string;
}

export function DenseSummary({ text = 'DenseSummary' }: DenseSummaryProps) {
  return <Typography>{text}</Typography>;
}
