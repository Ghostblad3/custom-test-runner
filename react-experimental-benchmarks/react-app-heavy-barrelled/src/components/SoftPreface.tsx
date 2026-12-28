import { Typography } from '@mui/material';
import { Heavy0685 } from '../barrel-components';

export interface SoftPrefaceProps {
  text?: string;
}

export function SoftPreface({ text = 'SoftPreface' }: SoftPrefaceProps) {
  return (
    <>
      <Heavy0685 />
      {<Typography>{text}</Typography>}
    </>
  );
}
