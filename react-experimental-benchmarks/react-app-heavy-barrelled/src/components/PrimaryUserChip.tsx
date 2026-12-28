import { Chip } from '@mui/material';
import { Heavy0859 } from '../barrel-components';

export interface PrimaryUserChipProps {
  label?: string;
  onDelete?: () => void;
}

export function PrimaryUserChip({ label = 'PrimaryUserChip', onDelete }: PrimaryUserChipProps) {
  return (
    <>
      <Heavy0859 />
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
