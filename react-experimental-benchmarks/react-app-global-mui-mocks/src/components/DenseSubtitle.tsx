import { Typography } from '@mui/material';

export interface DenseSubtitleProps {
  text?: string;
}

export function DenseSubtitle({ text = 'DenseSubtitle' }: DenseSubtitleProps) {
  return <Typography>{text}</Typography>;
}
