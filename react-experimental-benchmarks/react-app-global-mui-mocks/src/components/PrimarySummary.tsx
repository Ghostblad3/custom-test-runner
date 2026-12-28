import { Typography } from '@mui/material';

export interface PrimarySummaryProps {
  text?: string;
}

export function PrimarySummary({ text = 'PrimarySummary' }: PrimarySummaryProps) {
  return <Typography>{text}</Typography>;
}
