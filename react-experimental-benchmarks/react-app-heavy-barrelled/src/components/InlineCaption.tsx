import { Typography } from '@mui/material';
import { Heavy0843 } from '../barrel-components';

export interface InlineCaptionProps {
  text?: string;
}

export function InlineCaption({ text = 'InlineCaption' }: InlineCaptionProps) {
  return (
    <>
      <Heavy0843 />
      {<Typography>{text}</Typography>}
    </>
  );
}
