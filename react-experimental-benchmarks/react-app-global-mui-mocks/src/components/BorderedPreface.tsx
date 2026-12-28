import { Typography } from '@mui/material';

export interface BorderedPrefaceProps {
  text?: string;
}

export function BorderedPreface({ text = 'BorderedPreface' }: BorderedPrefaceProps) {
  return <Typography>{text}</Typography>;
}
