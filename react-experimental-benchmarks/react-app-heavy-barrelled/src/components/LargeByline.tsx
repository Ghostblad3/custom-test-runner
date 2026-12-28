import { Typography } from '@mui/material';
import { Heavy0667 } from '../barrel-components';

export interface LargeBylineProps {
  text?: string;
}

export function LargeByline({ text = 'LargeByline' }: LargeBylineProps) {
  return (
    <>
      <Heavy0667 />
      {<Typography>{text}</Typography>}
    </>
  );
}
