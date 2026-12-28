import { Typography } from '@mui/material';
import { Heavy0804 } from '../barrel-components';

export interface InlineTaglineProps {
  text?: string;
}

export function InlineTagline({ text = 'InlineTagline' }: InlineTaglineProps) {
  return (
    <>
      <Heavy0804 />
      {<Typography>{text}</Typography>}
    </>
  );
}
