import { Typography } from '@mui/material';
import { Heavy0660 } from '../barrel-components';

export interface SubtleCaptionProps {
  text?: string;
}

export function SubtleCaption({ text = 'SubtleCaption' }: SubtleCaptionProps) {
  return (
    <>
      <Heavy0660 />
      {<Typography>{text}</Typography>}
    </>
  );
}
