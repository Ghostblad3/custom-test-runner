import { Typography } from '@mui/material';
import { Heavy0661 } from '../barrel-components';

export interface FloatingQuoteProps {
  text?: string;
}

export function FloatingQuote({ text = 'FloatingQuote' }: FloatingQuoteProps) {
  return (
    <>
      <Heavy0661 />
      {<Typography>{text}</Typography>}
    </>
  );
}
