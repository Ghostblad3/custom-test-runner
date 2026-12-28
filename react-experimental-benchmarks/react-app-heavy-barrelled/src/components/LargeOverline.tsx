import { Typography } from '@mui/material';
import { Heavy0228 } from '../barrel-components';

export interface LargeOverlineProps {
  text?: string;
}

export function LargeOverline({ text = 'LargeOverline' }: LargeOverlineProps) {
  return (
    <>
      <Heavy0228 />
      {<Typography>{text}</Typography>}
    </>
  );
}
