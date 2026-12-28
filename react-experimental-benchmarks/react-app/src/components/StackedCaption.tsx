import { Typography } from '@mui/material';

export interface StackedCaptionProps {
  text?: string;
}

export function StackedCaption({ text = 'StackedCaption' }: StackedCaptionProps) {
  return <Typography>{text}</Typography>;
}
