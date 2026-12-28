import { Typography } from '@mui/material';
import { Heavy0567 } from '../barrel-components';

export interface SubtleTaglineProps {
  text?: string;
}

export function SubtleTagline({ text = 'SubtleTagline' }: SubtleTaglineProps) {
  return (
    <>
      <Heavy0567 />
      {<Typography>{text}</Typography>}
    </>
  );
}
