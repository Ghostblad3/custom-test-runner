import { Typography } from '@mui/material';

export interface PrimaryQuoteProps {
  text?: string;
}

export function PrimaryQuote({ text = 'PrimaryQuote' }: PrimaryQuoteProps) {
  return <Typography>{text}</Typography>;
}
