import { Typography } from '@mui/material';

export interface GhostQuoteProps {
  text?: string;
}

export function GhostQuote({ text = 'GhostQuote' }: GhostQuoteProps) {
  return <Typography>{text}</Typography>;
}
