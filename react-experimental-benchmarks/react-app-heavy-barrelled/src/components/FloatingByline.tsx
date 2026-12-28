import { Typography } from '@mui/material';
import { Heavy0102 } from '../barrel-components';

export interface FloatingBylineProps {
  text?: string;
}

export function FloatingByline({ text = 'FloatingByline' }: FloatingBylineProps) {
  return (
    <>
      <Heavy0102 />
      {<Typography>{text}</Typography>}
    </>
  );
}
