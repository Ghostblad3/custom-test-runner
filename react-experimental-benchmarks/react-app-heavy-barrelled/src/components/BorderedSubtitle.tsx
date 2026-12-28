import { Typography } from '@mui/material';
import { Heavy0735 } from '../barrel-components';

export interface BorderedSubtitleProps {
  text?: string;
}

export function BorderedSubtitle({ text = 'BorderedSubtitle' }: BorderedSubtitleProps) {
  return (
    <>
      <Heavy0735 />
      {<Typography>{text}</Typography>}
    </>
  );
}
