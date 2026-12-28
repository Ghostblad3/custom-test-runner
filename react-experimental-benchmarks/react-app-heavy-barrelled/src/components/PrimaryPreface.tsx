import { Typography } from '@mui/material';
import { Heavy0335 } from '../barrel-components';

export interface PrimaryPrefaceProps {
  text?: string;
}

export function PrimaryPreface({ text = 'PrimaryPreface' }: PrimaryPrefaceProps) {
  return (
    <>
      <Heavy0335 />
      {<Typography>{text}</Typography>}
    </>
  );
}
