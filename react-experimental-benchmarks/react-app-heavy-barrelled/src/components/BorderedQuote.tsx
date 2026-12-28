import { Typography } from '@mui/material';
import { Heavy0930 } from '../barrel-components';

export interface BorderedQuoteProps {
  text?: string;
}

export function BorderedQuote({ text = 'BorderedQuote' }: BorderedQuoteProps) {
  return (
    <>
      <Heavy0930 />
      {<Typography>{text}</Typography>}
    </>
  );
}
