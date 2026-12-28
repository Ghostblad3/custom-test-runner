import { Typography } from '@mui/material';
import { Heavy0613 } from '../barrel-components';

export interface CompactQuoteProps {
  text?: string;
}

export function CompactQuote({ text = 'CompactQuote' }: CompactQuoteProps) {
  return (
    <>
      <Heavy0613 />
      {<Typography>{text}</Typography>}
    </>
  );
}
