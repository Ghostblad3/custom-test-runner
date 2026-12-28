import { Typography } from '@mui/material';
import { Heavy0319 } from '../barrel-components';

export interface PrimarySubtitleProps {
  text?: string;
}

export function PrimarySubtitle({ text = 'PrimarySubtitle' }: PrimarySubtitleProps) {
  return (
    <>
      <Heavy0319 />
      {<Typography>{text}</Typography>}
    </>
  );
}
