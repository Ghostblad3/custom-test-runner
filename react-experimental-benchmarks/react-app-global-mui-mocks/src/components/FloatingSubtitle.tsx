import { Typography } from '@mui/material';

export interface FloatingSubtitleProps {
  text?: string;
}

export function FloatingSubtitle({ text = 'FloatingSubtitle' }: FloatingSubtitleProps) {
  return <Typography>{text}</Typography>;
}
