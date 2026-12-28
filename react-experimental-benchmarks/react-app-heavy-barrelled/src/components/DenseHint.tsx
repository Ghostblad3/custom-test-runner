import { Typography } from '@mui/material';
import { Heavy0255 } from '../barrel-components';

export interface DenseHintProps {
  text?: string;
}

export function DenseHint({ text = 'DenseHint' }: DenseHintProps) {
  return (
    <>
      <Heavy0255 />
      {<Typography>{text}</Typography>}
    </>
  );
}
