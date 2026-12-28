import { Typography } from '@mui/material';

export interface LargeCaptionProps {
  text?: string;
}

export function LargeCaption({ text = 'LargeCaption' }: LargeCaptionProps) {
  return <Typography>{text}</Typography>;
}
