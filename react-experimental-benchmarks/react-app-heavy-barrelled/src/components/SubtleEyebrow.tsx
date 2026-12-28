import { Typography } from '@mui/material';
import { Heavy0842 } from '../barrel-components';

export interface SubtleEyebrowProps {
  text?: string;
}

export function SubtleEyebrow({ text = 'SubtleEyebrow' }: SubtleEyebrowProps) {
  return (
    <>
      <Heavy0842 />
      {<Typography>{text}</Typography>}
    </>
  );
}
