import React, { useRef, useState } from 'react';
import { useAppStore } from '../../store/useAppStore';
import { exportToJSON, exportToCSV, importFromJSON } from '../../persistence/exportImport';
import { mergeToTransactions } from '../../utils/calculations';
import { Button } from '../common/Button';
import { Upload, FileSpreadsheet, FileJson, AlertCircle } from 'lucide-react';

export const DataExportImport: React.FC = () => {
  const { state, dispatch } = useAppStore();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleExportJSON = () => {
    exportToJSON(state);
  };

  const handleExportCSV = () => {
    const txs = mergeToTransactions(
      state.incomeEntries,
      state.expenseEntries,
      state.incomeSources,
      state.expenseCategories
    );
    exportToCSV(txs);
  };

  const handleImportJSON = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setErrorMsg(null);
    try {
      const importedState = await importFromJSON(file);
      const confirmText = 'Вы действительно хотите заменить все текущие данные данными из файла резервной копии? Это действие необратимо.';
      if (window.confirm(confirmText)) {
        dispatch({ type: 'LOAD_STATE', payload: importedState });
        alert('Данные успешно импортированы!');
      }
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Не удалось импортировать данные');
    } finally {
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="card" style={{ marginBottom: '1.25rem' }}>
      <h3 style={{ marginBottom: '0.75rem', color: 'var(--text-primary)', fontSize: '1.05rem', fontWeight: 700 }}>
        Экспорт и Импорт данных
      </h3>
      <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '1.25rem' }}>
        Вы можете сохранить свои данные в файл резервной копии на устройстве или загрузить их обратно.
        Также доступен экспорт всех операций в формат CSV для анализа в Excel или Google Таблицах.
      </p>

      {errorMsg && (
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          padding: '0.75rem 1rem',
          backgroundColor: 'var(--error-bg)',
          color: 'var(--error)',
          borderRadius: 'var(--radius-md)',
          marginBottom: '1rem',
          fontSize: '0.85rem'
        }}>
          <AlertCircle size={16} />
          <span>{errorMsg}</span>
        </div>
      )}

      <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
        <Button type="button" variant="secondary" icon={<FileJson size={16} />} onClick={handleExportJSON} size="sm">
          Экспорт JSON
        </Button>
        <Button type="button" variant="secondary" icon={<FileSpreadsheet size={16} />} onClick={handleExportCSV} size="sm">
          Экспорт CSV
        </Button>
        
        <input
          type="file"
          accept=".json"
          ref={fileInputRef}
          onChange={handleImportJSON}
          style={{ display: 'none' }}
        />
        <Button type="button" variant="primary" icon={<Upload size={16} />} onClick={triggerFileInput} size="sm">
          Импорт JSON
        </Button>
      </div>
    </div>
  );
};
