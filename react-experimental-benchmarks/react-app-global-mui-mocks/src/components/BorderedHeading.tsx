import { Typography } from '@mui/material';

export interface BorderedHeadingProps {
  text?: string;
}

export function BorderedHeading({ text = 'BorderedHeading' }: BorderedHeadingProps) {
  return <Typography>{text}</Typography>;
}
