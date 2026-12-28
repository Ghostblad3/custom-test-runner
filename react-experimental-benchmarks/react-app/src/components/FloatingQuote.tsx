import { Typography } from '@mui/material';

export interface FloatingQuoteProps {
  text?: string;
}

export function FloatingQuote({ text = 'FloatingQuote' }: FloatingQuoteProps) {
  return <Typography>{text}</Typography>;
}
