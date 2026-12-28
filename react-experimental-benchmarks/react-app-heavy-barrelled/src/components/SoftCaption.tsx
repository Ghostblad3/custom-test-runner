import { Typography } from '@mui/material';
import { Heavy0155 } from '../barrel-components';

export interface SoftCaptionProps {
  text?: string;
}

export function SoftCaption({ text = 'SoftCaption' }: SoftCaptionProps) {
  return (
    <>
      <Heavy0155 />
      {<Typography>{text}</Typography>}
    </>
  );
}
