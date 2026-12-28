import { Typography } from '@mui/material';

export interface CompactQuoteProps {
  text?: string;
}

export function CompactQuote({ text = 'CompactQuote' }: CompactQuoteProps) {
  return <Typography>{text}</Typography>;
}
