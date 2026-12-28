import { Typography } from '@mui/material';

export interface BorderedHeadlineProps {
  text?: string;
}

export function BorderedHeadline({ text = 'BorderedHeadline' }: BorderedHeadlineProps) {
  return <Typography>{text}</Typography>;
}
