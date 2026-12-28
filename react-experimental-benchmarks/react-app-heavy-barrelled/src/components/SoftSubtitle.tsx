import { Typography } from '@mui/material';
import { Heavy0915 } from '../barrel-components';

export interface SoftSubtitleProps {
  text?: string;
}

export function SoftSubtitle({ text = 'SoftSubtitle' }: SoftSubtitleProps) {
  return (
    <>
      <Heavy0915 />
      {<Typography>{text}</Typography>}
    </>
  );
}
