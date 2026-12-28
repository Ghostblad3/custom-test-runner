import { Typography } from '@mui/material';
import { Heavy0171 } from '../barrel-components';

export interface InlineHintProps {
  text?: string;
}

export function InlineHint({ text = 'InlineHint' }: InlineHintProps) {
  return (
    <>
      <Heavy0171 />
      {<Typography>{text}</Typography>}
    </>
  );
}
