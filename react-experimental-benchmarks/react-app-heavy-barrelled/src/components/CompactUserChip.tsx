import { Chip } from '@mui/material';
import { Heavy0939 } from '../barrel-components';

export interface CompactUserChipProps {
  label?: string;
  onDelete?: () => void;
}

export function CompactUserChip({ label = 'CompactUserChip', onDelete }: CompactUserChipProps) {
  return (
    <>
      <Heavy0939 />
      {(
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  )}
    </>
  );
}
