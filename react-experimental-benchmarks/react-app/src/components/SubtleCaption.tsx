import { Typography } from '@mui/material';

export interface SubtleCaptionProps {
  text?: string;
}

export function SubtleCaption({ text = 'SubtleCaption' }: SubtleCaptionProps) {
  return <Typography>{text}</Typography>;
}
