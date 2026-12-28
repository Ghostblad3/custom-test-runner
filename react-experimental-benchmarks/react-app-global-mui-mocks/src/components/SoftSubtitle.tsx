import { Typography } from '@mui/material';

export interface SoftSubtitleProps {
  text?: string;
}

export function SoftSubtitle({ text = 'SoftSubtitle' }: SoftSubtitleProps) {
  return <Typography>{text}</Typography>;
}
