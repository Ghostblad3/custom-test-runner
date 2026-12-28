import { Typography } from '@mui/material';
import { Heavy0152 } from '../barrel-components';

export interface GhostQuoteProps {
  text?: string;
}

export function GhostQuote({ text = 'GhostQuote' }: GhostQuoteProps) {
  return (
    <>
      <Heavy0152 />
      {<Typography>{text}</Typography>}
    </>
  );
}
