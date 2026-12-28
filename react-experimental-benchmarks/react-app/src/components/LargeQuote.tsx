import { Typography } from '@mui/material';

export interface LargeQuoteProps {
  text?: string;
}

export function LargeQuote({ text = 'LargeQuote' }: LargeQuoteProps) {
  return <Typography>{text}</Typography>;
}
