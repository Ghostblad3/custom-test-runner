import { Typography } from '@mui/material';
import { Heavy0401 } from '../barrel-components';

export interface SoftQuoteProps {
  text?: string;
}

export function SoftQuote({ text = 'SoftQuote' }: SoftQuoteProps) {
  return (
    <>
      <Heavy0401 />
      {<Typography>{text}</Typography>}
    </>
  );
}
