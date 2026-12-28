import { Typography } from '@mui/material';

export interface SubtleQuoteProps {
  text?: string;
}

export function SubtleQuote({ text = 'SubtleQuote' }: SubtleQuoteProps) {
  return <Typography>{text}</Typography>;
}
