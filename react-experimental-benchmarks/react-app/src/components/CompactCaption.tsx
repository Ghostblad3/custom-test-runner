import { Typography } from '@mui/material';

export interface CompactCaptionProps {
  text?: string;
}

export function CompactCaption({ text = 'CompactCaption' }: CompactCaptionProps) {
  return <Typography>{text}</Typography>;
}
