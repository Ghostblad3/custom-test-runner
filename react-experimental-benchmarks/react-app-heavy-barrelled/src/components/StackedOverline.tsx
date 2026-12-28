import { Typography } from '@mui/material';
import { Heavy0878 } from '../barrel-components';

export interface StackedOverlineProps {
  text?: string;
}

export function StackedOverline({ text = 'StackedOverline' }: StackedOverlineProps) {
  return (
    <>
      <Heavy0878 />
      {<Typography>{text}</Typography>}
    </>
  );
}
