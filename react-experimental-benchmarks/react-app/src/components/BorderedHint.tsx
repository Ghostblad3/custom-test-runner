import { Typography } from '@mui/material';

export interface BorderedHintProps {
  text?: string;
}

export function BorderedHint({ text = 'BorderedHint' }: BorderedHintProps) {
  return <Typography>{text}</Typography>;
}
