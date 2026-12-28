import { Typography } from '@mui/material';

export interface BorderedSummaryProps {
  text?: string;
}

export function BorderedSummary({ text = 'BorderedSummary' }: BorderedSummaryProps) {
  return <Typography>{text}</Typography>;
}
