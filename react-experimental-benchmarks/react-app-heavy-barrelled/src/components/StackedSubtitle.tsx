import { Typography } from '@mui/material';
import { Heavy0569 } from '../barrel-components';

export interface StackedSubtitleProps {
  text?: string;
}

export function StackedSubtitle({ text = 'StackedSubtitle' }: StackedSubtitleProps) {
  return (
    <>
      <Heavy0569 />
      {<Typography>{text}</Typography>}
    </>
  );
}
