import { Typography } from '@mui/material';
import { Heavy0255 } from '../barrel-components';

export interface DenseQuoteProps {
  text?: string;
}

export function DenseQuote({ text = 'DenseQuote' }: DenseQuoteProps) {
  return (
    <>
      <Heavy0255 />
      {<Typography>{text}</Typography>}
    </>
  );
}
