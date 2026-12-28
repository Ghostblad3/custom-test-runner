import { Typography } from '@mui/material';
import { Heavy0971 } from '../barrel-components';

export interface StackedCaptionProps {
  text?: string;
}

export function StackedCaption({ text = 'StackedCaption' }: StackedCaptionProps) {
  return (
    <>
      <Heavy0971 />
      {<Typography>{text}</Typography>}
    </>
  );
}
