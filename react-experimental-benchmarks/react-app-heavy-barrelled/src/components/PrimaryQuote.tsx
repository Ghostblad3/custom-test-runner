import { Typography } from '@mui/material';
import { Heavy0661 } from '../barrel-components';

export interface PrimaryQuoteProps {
  text?: string;
}

export function PrimaryQuote({ text = 'PrimaryQuote' }: PrimaryQuoteProps) {
  return (
    <>
      <Heavy0661 />
      {<Typography>{text}</Typography>}
    </>
  );
}
