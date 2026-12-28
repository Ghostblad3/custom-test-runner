import { Typography } from '@mui/material';
import { Heavy0225 } from '../barrel-components';

export interface SoftHintProps {
  text?: string;
}

export function SoftHint({ text = 'SoftHint' }: SoftHintProps) {
  return (
    <>
      <Heavy0225 />
      {<Typography>{text}</Typography>}
    </>
  );
}
