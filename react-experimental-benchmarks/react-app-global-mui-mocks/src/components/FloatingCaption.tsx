import { Typography } from '@mui/material';

export interface FloatingCaptionProps {
  text?: string;
}

export function FloatingCaption({ text = 'FloatingCaption' }: FloatingCaptionProps) {
  return <Typography>{text}</Typography>;
}
