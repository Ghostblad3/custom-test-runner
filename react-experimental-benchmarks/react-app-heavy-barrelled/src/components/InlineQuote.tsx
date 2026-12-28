import { Typography } from '@mui/material';
import { Heavy0535 } from '../barrel-components';

export interface InlineQuoteProps {
  text?: string;
}

export function InlineQuote({ text = 'InlineQuote' }: InlineQuoteProps) {
  return (
    <>
      <Heavy0535 />
      {<Typography>{text}</Typography>}
    </>
  );
}
