import { Typography } from '@mui/material';

export interface SubtleSubtitleProps {
  text?: string;
}

export function SubtleSubtitle({ text = 'SubtleSubtitle' }: SubtleSubtitleProps) {
  return <Typography>{text}</Typography>;
}
