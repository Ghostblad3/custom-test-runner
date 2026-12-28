import { Typography } from '@mui/material';

export interface SoftQuoteProps {
  text?: string;
}

export function SoftQuote({ text = 'SoftQuote' }: SoftQuoteProps) {
  return <Typography>{text}</Typography>;
}
