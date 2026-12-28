import { Typography } from '@mui/material';

export interface BorderedQuoteProps {
  text?: string;
}

export function BorderedQuote({ text = 'BorderedQuote' }: BorderedQuoteProps) {
  return <Typography>{text}</Typography>;
}
