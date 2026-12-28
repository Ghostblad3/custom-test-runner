import { Typography } from '@mui/material';
import { Heavy0471 } from '../barrel-components';

export interface DenseCaptionProps {
  text?: string;
}

export function DenseCaption({ text = 'DenseCaption' }: DenseCaptionProps) {
  return (
    <>
      <Heavy0471 />
      {<Typography>{text}</Typography>}
    </>
  );
}
