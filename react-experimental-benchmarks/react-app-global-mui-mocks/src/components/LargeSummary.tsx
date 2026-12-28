import { Typography } from '@mui/material';

export interface LargeSummaryProps {
  text?: string;
}

export function LargeSummary({ text = 'LargeSummary' }: LargeSummaryProps) {
  return <Typography>{text}</Typography>;
}
