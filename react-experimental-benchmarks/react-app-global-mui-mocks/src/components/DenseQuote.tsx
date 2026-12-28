import { Typography } from '@mui/material';

export interface DenseQuoteProps {
  text?: string;
}

export function DenseQuote({ text = 'DenseQuote' }: DenseQuoteProps) {
  return <Typography>{text}</Typography>;
}
