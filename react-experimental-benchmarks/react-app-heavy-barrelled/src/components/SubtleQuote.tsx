import { Typography } from '@mui/material';
import { Heavy0822 } from '../barrel-components';

export interface SubtleQuoteProps {
  text?: string;
}

export function SubtleQuote({ text = 'SubtleQuote' }: SubtleQuoteProps) {
  return (
    <>
      <Heavy0822 />
      {<Typography>{text}</Typography>}
    </>
  );
}
