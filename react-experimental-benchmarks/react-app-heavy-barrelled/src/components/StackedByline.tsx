import { Typography } from '@mui/material';
import { Heavy0664 } from '../barrel-components';

export interface StackedBylineProps {
  text?: string;
}

export function StackedByline({ text = 'StackedByline' }: StackedBylineProps) {
  return (
    <>
      <Heavy0664 />
      {<Typography>{text}</Typography>}
    </>
  );
}
