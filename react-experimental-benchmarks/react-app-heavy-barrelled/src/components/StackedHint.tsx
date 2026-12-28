import { Typography } from '@mui/material';
import { Heavy0086 } from '../barrel-components';

export interface StackedHintProps {
  text?: string;
}

export function StackedHint({ text = 'StackedHint' }: StackedHintProps) {
  return (
    <>
      <Heavy0086 />
      {<Typography>{text}</Typography>}
    </>
  );
}
