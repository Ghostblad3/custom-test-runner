import { Typography } from '@mui/material';
import { Heavy0199 } from '../barrel-components';

export interface StackedQuoteProps {
  text?: string;
}

export function StackedQuote({ text = 'StackedQuote' }: StackedQuoteProps) {
  return (
    <>
      <Heavy0199 />
      {<Typography>{text}</Typography>}
    </>
  );
}
