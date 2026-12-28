import { Typography } from '@mui/material';

export interface SoftCaptionProps {
  text?: string;
}

export function SoftCaption({ text = 'SoftCaption' }: SoftCaptionProps) {
  return <Typography>{text}</Typography>;
}
