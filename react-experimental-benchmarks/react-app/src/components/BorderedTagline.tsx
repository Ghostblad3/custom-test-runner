import { Typography } from '@mui/material';

export interface BorderedTaglineProps {
  text?: string;
}

export function BorderedTagline({ text = 'BorderedTagline' }: BorderedTaglineProps) {
  return <Typography>{text}</Typography>;
}
