import { Typography } from '@mui/material';
import { Heavy0866 } from '../barrel-components';

export interface BorderedHeadingProps {
  text?: string;
}

export function BorderedHeading({ text = 'BorderedHeading' }: BorderedHeadingProps) {
  return (
    <>
      <Heavy0866 />
      {<Typography>{text}</Typography>}
    </>
  );
}
