import { Typography } from '@mui/material';
import { Heavy0831 } from '../barrel-components';

export interface CompactCaptionProps {
  text?: string;
}

export function CompactCaption({ text = 'CompactCaption' }: CompactCaptionProps) {
  return (
    <>
      <Heavy0831 />
      {<Typography>{text}</Typography>}
    </>
  );
}
