import { Typography } from '@mui/material';
import { Heavy0529 } from '../barrel-components';

export interface DenseSubtitleProps {
  text?: string;
}

export function DenseSubtitle({ text = 'DenseSubtitle' }: DenseSubtitleProps) {
  return (
    <>
      <Heavy0529 />
      {<Typography>{text}</Typography>}
    </>
  );
}
