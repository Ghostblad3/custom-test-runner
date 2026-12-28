import { Typography } from '@mui/material';
import { Heavy0334 } from '../barrel-components';

export interface SubtleBylineProps {
  text?: string;
}

export function SubtleByline({ text = 'SubtleByline' }: SubtleBylineProps) {
  return (
    <>
      <Heavy0334 />
      {<Typography>{text}</Typography>}
    </>
  );
}
