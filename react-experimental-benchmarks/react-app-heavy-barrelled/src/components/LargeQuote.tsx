import { Typography } from '@mui/material';
import { Heavy0695 } from '../barrel-components';

export interface LargeQuoteProps {
  text?: string;
}

export function LargeQuote({ text = 'LargeQuote' }: LargeQuoteProps) {
  return (
    <>
      <Heavy0695 />
      {<Typography>{text}</Typography>}
    </>
  );
}
