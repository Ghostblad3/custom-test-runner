import { Typography } from '@mui/material';
import { Heavy0030 } from '../barrel-components';

export interface InlineEyebrowProps {
  text?: string;
}

export function InlineEyebrow({ text = 'InlineEyebrow' }: InlineEyebrowProps) {
  return (
    <>
      <Heavy0030 />
      {<Typography>{text}</Typography>}
    </>
  );
}
