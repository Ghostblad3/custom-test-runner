import { Typography } from '@mui/material';
import { Heavy0822 } from '../barrel-components';

export interface PrimaryCaptionProps {
  text?: string;
}

export function PrimaryCaption({ text = 'PrimaryCaption' }: PrimaryCaptionProps) {
  return (
    <>
      <Heavy0822 />
      {<Typography>{text}</Typography>}
    </>
  );
}
