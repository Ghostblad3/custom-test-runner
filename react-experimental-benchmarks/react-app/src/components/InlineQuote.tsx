import { Typography } from '@mui/material';

export interface InlineQuoteProps {
  text?: string;
}

export function InlineQuote({ text = 'InlineQuote' }: InlineQuoteProps) {
  return <Typography>{text}</Typography>;
}
