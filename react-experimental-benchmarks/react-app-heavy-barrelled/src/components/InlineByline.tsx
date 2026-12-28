import { Typography } from '@mui/material';
import { Heavy0985 } from '../barrel-components';

export interface InlineBylineProps {
  text?: string;
}

export function InlineByline({ text = 'InlineByline' }: InlineBylineProps) {
  return (
    <>
      <Heavy0985 />
      {<Typography>{text}</Typography>}
    </>
  );
}
