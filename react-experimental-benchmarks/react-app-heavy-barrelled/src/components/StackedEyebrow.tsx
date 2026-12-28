import { Typography } from '@mui/material';
import { Heavy0660 } from '../barrel-components';

export interface StackedEyebrowProps {
  text?: string;
}

export function StackedEyebrow({ text = 'StackedEyebrow' }: StackedEyebrowProps) {
  return (
    <>
      <Heavy0660 />
      {<Typography>{text}</Typography>}
    </>
  );
}
