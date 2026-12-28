import { Typography } from '@mui/material';
import { Heavy0879 } from '../barrel-components';

export interface InlineOverlineProps {
  text?: string;
}

export function InlineOverline({ text = 'InlineOverline' }: InlineOverlineProps) {
  return (
    <>
      <Heavy0879 />
      {<Typography>{text}</Typography>}
    </>
  );
}
