import { Typography } from '@mui/material';

export interface BorderedEyebrowProps {
  text?: string;
}

export function BorderedEyebrow({ text = 'BorderedEyebrow' }: BorderedEyebrowProps) {
  return <Typography>{text}</Typography>;
}
