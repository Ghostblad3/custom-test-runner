import { Typography } from '@mui/material';

export interface BorderedExcerptProps {
  text?: string;
}

export function BorderedExcerpt({ text = 'BorderedExcerpt' }: BorderedExcerptProps) {
  return <Typography>{text}</Typography>;
}
