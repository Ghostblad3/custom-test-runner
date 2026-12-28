import { Typography } from '@mui/material';
import { Heavy0523 } from '../barrel-components';

export interface SubtleOverlineProps {
  text?: string;
}

export function SubtleOverline({ text = 'SubtleOverline' }: SubtleOverlineProps) {
  return (
    <>
      <Heavy0523 />
      {<Typography>{text}</Typography>}
    </>
  );
}
