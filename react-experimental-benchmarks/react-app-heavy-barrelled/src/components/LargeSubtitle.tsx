import { Typography } from '@mui/material';
import { Heavy0370 } from '../barrel-components';

export interface LargeSubtitleProps {
  text?: string;
}

export function LargeSubtitle({ text = 'LargeSubtitle' }: LargeSubtitleProps) {
  return (
    <>
      <Heavy0370 />
      {<Typography>{text}</Typography>}
    </>
  );
}
