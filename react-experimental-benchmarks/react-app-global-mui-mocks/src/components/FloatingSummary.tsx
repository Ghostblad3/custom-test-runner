import { Typography } from '@mui/material';

export interface FloatingSummaryProps {
  text?: string;
}

export function FloatingSummary({ text = 'FloatingSummary' }: FloatingSummaryProps) {
  return <Typography>{text}</Typography>;
}
