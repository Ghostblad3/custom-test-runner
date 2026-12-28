import { Typography } from '@mui/material';
import { Heavy0271 } from '../barrel-components';

export interface LargeEyebrowProps {
  text?: string;
}

export function LargeEyebrow({ text = 'LargeEyebrow' }: LargeEyebrowProps) {
  return (
    <>
      <Heavy0271 />
      {<Typography>{text}</Typography>}
    </>
  );
}
