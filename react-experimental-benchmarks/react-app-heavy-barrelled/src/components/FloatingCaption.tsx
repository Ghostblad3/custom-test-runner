import { Typography } from '@mui/material';
import { Heavy0065 } from '../barrel-components';

export interface FloatingCaptionProps {
  text?: string;
}

export function FloatingCaption({ text = 'FloatingCaption' }: FloatingCaptionProps) {
  return (
    <>
      <Heavy0065 />
      {<Typography>{text}</Typography>}
    </>
  );
}
