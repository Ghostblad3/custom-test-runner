import { Typography } from '@mui/material';
import { Heavy0766 } from '../barrel-components';

export interface SoftBylineProps {
  text?: string;
}

export function SoftByline({ text = 'SoftByline' }: SoftBylineProps) {
  return (
    <>
      <Heavy0766 />
      {<Typography>{text}</Typography>}
    </>
  );
}
