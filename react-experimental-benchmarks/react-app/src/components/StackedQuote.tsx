import { Typography } from '@mui/material';

export interface StackedQuoteProps {
  text?: string;
}

export function StackedQuote({ text = 'StackedQuote' }: StackedQuoteProps) {
  return <Typography>{text}</Typography>;
}
