import { Typography } from '@mui/material';

export interface SoftSummaryProps {
  text?: string;
}

export function SoftSummary({ text = 'SoftSummary' }: SoftSummaryProps) {
  return <Typography>{text}</Typography>;
}
