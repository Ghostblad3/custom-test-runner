import { Typography } from '@mui/material';

export interface StackedSummaryProps {
  text?: string;
}

export function StackedSummary({ text = 'StackedSummary' }: StackedSummaryProps) {
  return <Typography>{text}</Typography>;
}
