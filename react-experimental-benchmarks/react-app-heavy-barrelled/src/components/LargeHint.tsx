import { Typography } from '@mui/material';
import { Heavy0685 } from '../barrel-components';

export interface LargeHintProps {
  text?: string;
}

export function LargeHint({ text = 'LargeHint' }: LargeHintProps) {
  return (
    <>
      <Heavy0685 />
      {<Typography>{text}</Typography>}
    </>
  );
}
