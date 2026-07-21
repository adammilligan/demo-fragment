import { MigrationManifest } from 'redux-persist';

export const migrations: MigrationManifest = {
  /**
   * Demo-фрагмент: миграя миграции для совместимости с persist
   * @param state Состояние
   */
  1: state => state
};
