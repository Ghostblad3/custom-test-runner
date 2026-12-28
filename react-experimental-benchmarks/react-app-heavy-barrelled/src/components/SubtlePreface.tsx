import { Typography } from '@mui/material';
import { Heavy0652 } from '../barrel-components';

export interface SubtlePrefaceProps {
  text?: string;
}

export function SubtlePreface({ text = 'SubtlePreface' }: SubtlePrefaceProps) {
  return (
    <>
      <Heavy0652 />
      {<Typography>{text}</Typography>}
    </>
  );
}
