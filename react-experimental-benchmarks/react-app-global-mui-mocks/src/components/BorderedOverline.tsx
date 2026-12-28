import { Typography } from '@mui/material';

export interface BorderedOverlineProps {
  text?: string;
}

export function BorderedOverline({ text = 'BorderedOverline' }: BorderedOverlineProps) {
  return <Typography>{text}</Typography>;
}
