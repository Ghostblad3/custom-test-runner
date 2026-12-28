import { Typography } from '@mui/material';

export interface StackedSubtitleProps {
  text?: string;
}

export function StackedSubtitle({ text = 'StackedSubtitle' }: StackedSubtitleProps) {
  return <Typography>{text}</Typography>;
}
