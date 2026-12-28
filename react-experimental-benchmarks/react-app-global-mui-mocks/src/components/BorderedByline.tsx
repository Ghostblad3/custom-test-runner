import { Typography } from '@mui/material';

export interface BorderedBylineProps {
  text?: string;
}

export function BorderedByline({ text = 'BorderedByline' }: BorderedBylineProps) {
  return <Typography>{text}</Typography>;
}
