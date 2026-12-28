import { Typography } from '@mui/material';
import { Heavy0655 } from '../barrel-components';

export interface FloatingSubtitleProps {
  text?: string;
}

export function FloatingSubtitle({ text = 'FloatingSubtitle' }: FloatingSubtitleProps) {
  return (
    <>
      <Heavy0655 />
      {<Typography>{text}</Typography>}
    </>
  );
}
