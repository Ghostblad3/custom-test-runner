import { Typography } from '@mui/material';
import { Heavy0399 } from '../barrel-components';

export interface LargePrefaceProps {
  text?: string;
}

export function LargePreface({ text = 'LargePreface' }: LargePrefaceProps) {
  return (
    <>
      <Heavy0399 />
      {<Typography>{text}</Typography>}
    </>
  );
}
