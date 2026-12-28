import { Typography } from '@mui/material';
import { Heavy0806 } from '../barrel-components';

export interface StackedTaglineProps {
  text?: string;
}

export function StackedTagline({ text = 'StackedTagline' }: StackedTaglineProps) {
  return (
    <>
      <Heavy0806 />
      {<Typography>{text}</Typography>}
    </>
  );
}
