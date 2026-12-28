import { Typography } from '@mui/material';
import { Heavy0621 } from '../barrel-components';

export interface LargeTaglineProps {
  text?: string;
}

export function LargeTagline({ text = 'LargeTagline' }: LargeTaglineProps) {
  return (
    <>
      <Heavy0621 />
      {<Typography>{text}</Typography>}
    </>
  );
}
