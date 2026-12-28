import { Typography } from '@mui/material';
import { Heavy0527 } from '../barrel-components';

export interface LargeCaptionProps {
  text?: string;
}

export function LargeCaption({ text = 'LargeCaption' }: LargeCaptionProps) {
  return (
    <>
      <Heavy0527 />
      {<Typography>{text}</Typography>}
    </>
  );
}
