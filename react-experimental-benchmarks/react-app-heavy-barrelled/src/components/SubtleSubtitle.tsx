import { Typography } from '@mui/material';
import { Heavy0056 } from '../barrel-components';

export interface SubtleSubtitleProps {
  text?: string;
}

export function SubtleSubtitle({ text = 'SubtleSubtitle' }: SubtleSubtitleProps) {
  return (
    <>
      <Heavy0056 />
      {<Typography>{text}</Typography>}
    </>
  );
}
