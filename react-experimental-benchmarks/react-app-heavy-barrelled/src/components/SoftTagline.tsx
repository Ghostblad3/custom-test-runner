import { Typography } from '@mui/material';
import { Heavy0003 } from '../barrel-components';

export interface SoftTaglineProps {
  text?: string;
}

export function SoftTagline({ text = 'SoftTagline' }: SoftTaglineProps) {
  return (
    <>
      <Heavy0003 />
      {<Typography>{text}</Typography>}
    </>
  );
}
