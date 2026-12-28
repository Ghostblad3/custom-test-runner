import { Chip } from '@mui/material';
import { Heavy0669 } from '../barrel-components';

export interface DenseSkillChipProps {
  label?: string;
  onDelete?: () => void;
}

export function DenseSkillChip({ label = 'DenseSkillChip', onDelete }: DenseSkillChipProps) {
  return (
    <>
      <Heavy0669 />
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
