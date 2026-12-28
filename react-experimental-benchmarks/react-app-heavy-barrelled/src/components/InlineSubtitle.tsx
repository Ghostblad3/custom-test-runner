import { Typography } from '@mui/material';
import { Heavy0734 } from '../barrel-components';

export interface InlineSubtitleProps {
  text?: string;
}

export function InlineSubtitle({ text = 'InlineSubtitle' }: InlineSubtitleProps) {
  return (
    <>
      <Heavy0734 />
      {<Typography>{text}</Typography>}
    </>
  );
}
