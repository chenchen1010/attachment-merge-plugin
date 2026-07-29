import './App.css';
import { bitable, FieldType, IAttachmentFieldMeta, IOpenAttachment, IOpenCellValue, ITable } from '@lark-base-open/js-sdk';
import { Button, Modal, Progress, Radio, Select, Space, Switch, Toast, Typography } from '@douyinfe/semi-ui';
import { IconComment } from '@douyinfe/semi-icons';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';

const MIN_SOURCE_FIELDS = 2;
const MAX_SOURCE_FIELDS = 4;
const BATCH_SIZE = 50;

type Scope = 'selected' | 'view' | 'all';

type MergeOptions = {
  deduplicate: boolean;
  appendMode: boolean;
};

type ErrorItem = {
  recordId: string;
  error: string;
};

function deduplicateByToken(attachments: IOpenAttachment[]): IOpenAttachment[] {
  const seen = new Set<string>();
  return attachments.filter((att) => {
    if (seen.has(att.token)) {
      return false;
    }
    seen.add(att.token);
    return true;
  });
}

function mergeAttachments(
  sourceAttachments: (IOpenAttachment[] | null | undefined)[],
  targetAttachments: IOpenAttachment[] | null | undefined,
  options: MergeOptions
): IOpenAttachment[] {
  const target = targetAttachments || [];
  let merged: IOpenAttachment[] = [];

  for (const sourceAtt of sourceAttachments) {
    const arr = sourceAtt || [];
    merged = [...merged, ...arr];
  }

  if (options.appendMode) {
    if (options.deduplicate) {
      const targetTokens = new Set(target.map((att) => att.token));
      const seenNew = new Set<string>();
      merged = merged.filter((att) => {
        if (targetTokens.has(att.token)) {
          return false;
        }
        if (seenNew.has(att.token)) {
          return false;
        }
        seenNew.add(att.token);
        return true;
      });
    }
    return [...target, ...merged];
  }

  if (options.deduplicate) {
    merged = deduplicateByToken(merged);
  }

  return merged;
}

function getErrorMessage(error: unknown): string {
  if (error instanceof Error) {
    return error.message;
  }
  try {
    return JSON.stringify(error);
  } catch {
    return String(error);
  }
}

function getUniqueFieldName(baseName: string, existingNames: string[]): string {
  if (!existingNames.includes(baseName)) {
    return baseName;
  }
  let index = 2;
  while (existingNames.includes(`${baseName} (${index})`)) {
    index += 1;
  }
  return `${baseName} (${index})`;
}

export default function App() {
  const { t } = useTranslation();
  const [table, setTable] = useState<ITable | null>(null);
  const [attachmentFields, setAttachmentFields] = useState<IAttachmentFieldMeta[]>([]);
  const [sourceFieldIds, setSourceFieldIds] = useState<string[]>(Array.from({ length: MIN_SOURCE_FIELDS }, () => ''));
  const [targetFieldId, setTargetFieldId] = useState<string>('');
  const [scope, setScope] = useState<Scope>('view');
  const [dedupe, setDedupe] = useState(true);
  const [appendMode, setAppendMode] = useState(false);
  const [estimatedCount, setEstimatedCount] = useState<number | null>(null);
  const [processing, setProcessing] = useState(false);
  const [progress, setProgress] = useState({ current: 0, total: 0 });
  const [result, setResult] = useState<{ total: number; success: number; failed: number } | null>(null);
  const [errorList, setErrorList] = useState<ErrorItem[]>([]);
  const [errorModalVisible, setErrorModalVisible] = useState(false);
  const [creatingTargetField, setCreatingTargetField] = useState(false);

  const refreshFields = useCallback(async () => {
    if (!table) {
      return;
    }
    try {
      const fields = await table.getFieldMetaListByType<IAttachmentFieldMeta>(FieldType.Attachment);
      setAttachmentFields(fields);
      const fieldIdSet = new Set(fields.map((field) => field.id));
      setSourceFieldIds((prev) => prev.map((id) => (id && fieldIdSet.has(id) ? id : '')));
      setTargetFieldId((prev) => (prev && fieldIdSet.has(prev) ? prev : ''));
    } catch (error) {
      Toast.error(t('errorLoadFields'));
    }
  }, [table, t]);

  useEffect(() => {
    let mounted = true;
    const init = async () => {
      try {
        const activeTable = await bitable.base.getActiveTable();
        if (!mounted) {
          return;
        }
        setTable(activeTable);
      } catch (error) {
        Toast.error(t('errorLoadTable'));
      }
    };
    init();
    return () => {
      mounted = false;
    };
  }, [t]);

  useEffect(() => {
    if (!table) {
      return;
    }
    refreshFields();
    const offAdd = table.onFieldAdd(refreshFields);
    const offModify = table.onFieldModify(refreshFields);
    const offDelete = table.onFieldDelete(refreshFields);
    return () => {
      offAdd?.();
      offModify?.();
      offDelete?.();
    };
  }, [table, refreshFields]);

  const getRecordIdsByScope = useCallback(async (targetScope: Scope): Promise<string[]> => {
    if (!table) {
      return [];
    }
    if (targetScope === 'all') {
      return await table.getRecordIdList();
    }
    if (targetScope === 'selected') {
      const selection = await bitable.base.getSelection();
      return selection.recordId ? [selection.recordId] : [];
    }
    const activeView = await table.getActiveView();
    const ids = await activeView.getVisibleRecordIdList();
    return ids.filter((id: string | undefined): id is string => Boolean(id));
  }, [table]);

  const updateEstimatedCount = useCallback(async (targetScope: Scope) => {
    if (!table) {
      return;
    }
    try {
      const ids = await getRecordIdsByScope(targetScope);
      setEstimatedCount(ids.length);
    } catch (error) {
      setEstimatedCount(null);
      Toast.error(t('errorGetCount'));
    }
  }, [getRecordIdsByScope, table, t]);

  useEffect(() => {
    if (!table) {
      return;
    }
    updateEstimatedCount(scope);
  }, [table, updateEstimatedCount]);

  useEffect(() => {
    if (!table) {
      return;
    }
    const offSelection = bitable.base.onSelectionChange(() => {
      updateEstimatedCount(scope);
    });
    const offRecordAdd = table.onRecordAdd(() => {
      if (scope === 'all') {
        updateEstimatedCount(scope);
      }
    });
    const offRecordDelete = table.onRecordDelete(() => {
      if (scope === 'all') {
        updateEstimatedCount(scope);
      }
    });
    return () => {
      offSelection?.();
      offRecordAdd?.();
      offRecordDelete?.();
    };
  }, [scope, table, updateEstimatedCount]);

  useEffect(() => {
    if (!table) {
      return;
    }
    if (scope === 'all') {
      return;
    }
    const timer = window.setInterval(() => {
      updateEstimatedCount(scope);
    }, 1500);
    return () => {
      window.clearInterval(timer);
    };
  }, [scope, table, updateEstimatedCount]);

  const fieldOptions = useMemo(() => {
    return attachmentFields.map((field) => ({ label: field.name, value: field.id }));
  }, [attachmentFields]);

  const duplicateFieldIds = useMemo(() => {
    const selectedIds = [...sourceFieldIds, targetFieldId].filter(Boolean);
    const seen = new Set<string>();
    const dup = new Set<string>();
    selectedIds.forEach((id) => {
      if (seen.has(id)) {
        dup.add(id);
      }
      seen.add(id);
    });
    return dup;
  }, [sourceFieldIds, targetFieldId]);

  const hasDuplicate = duplicateFieldIds.size > 0;
  const hasEmptySource = sourceFieldIds.some((id) => !id);
  const hasEmptyTarget = !targetFieldId;

  const validationMessages = useMemo(() => {
    const messages: string[] = [];
    if (hasEmptySource || hasEmptyTarget) {
      messages.push(t('errorFieldNotSelected'));
    }
    if (hasDuplicate) {
      messages.push(t('errorFieldDuplicate'));
    }
    return messages;
  }, [hasEmptySource, hasEmptyTarget, hasDuplicate, t]);

  const handleSourceFieldChange = useCallback((index: number, value: string) => {
    setSourceFieldIds((prev) => prev.map((id, idx) => (idx === index ? value : id)));
  }, []);

  const handleAddSourceField = useCallback(() => {
    setSourceFieldIds((prev) => (prev.length >= MAX_SOURCE_FIELDS ? prev : [...prev, '']));
  }, []);

  const handleRemoveSourceField = useCallback((index: number) => {
    setSourceFieldIds((prev) => (prev.length <= MIN_SOURCE_FIELDS ? prev : prev.filter((_, idx) => idx !== index)));
  }, []);

  const handleCreateTargetField = useCallback(async () => {
    if (!table) {
      return;
    }
    setCreatingTargetField(true);
    try {
      const baseName = t('newTargetFieldName');
      const existingNames = attachmentFields.map((field) => field.name);
      const fieldName = getUniqueFieldName(baseName, existingNames);
      const fieldId = await table.addField({
        type: FieldType.Attachment,
        name: fieldName,
      });
      await refreshFields();
      setTargetFieldId(fieldId);
      Toast.success(t('createTargetFieldSuccess'));
    } catch (error) {
      Toast.error(t('errorCreateTargetField', { reason: getErrorMessage(error) }));
    } finally {
      setCreatingTargetField(false);
    }
  }, [attachmentFields, refreshFields, table, t]);

  const handleScopeChange = useCallback((value: Scope) => {
    setScope(value);
    updateEstimatedCount(value);
  }, [updateEstimatedCount]);

  const startMerge = useCallback(async () => {
    if (processing) {
      return;
    }
    if (!table) {
      Toast.error(t('errorLoadTable'));
      return;
    }
    if (hasEmptySource || hasEmptyTarget) {
      Toast.error(t('errorFieldNotSelected'));
      return;
    }
    if (hasDuplicate) {
      Toast.error(t('errorFieldDuplicate'));
      return;
    }

    let recordIds: string[] = [];
    try {
      recordIds = await getRecordIdsByScope(scope);
    } catch (error) {
      Toast.error(t('errorGetRecords'));
      return;
    }

    if (recordIds.length === 0) {
      Toast.error(t('errorNoRecords'));
      return;
    }

    setProcessing(true);
    setProgress({ current: 0, total: recordIds.length });
    setResult(null);
    setErrorList([]);

    let success = 0;
    let failed = 0;
    const errors: ErrorItem[] = [];

    try {
      for (let i = 0; i < recordIds.length; i += BATCH_SIZE) {
        const batchIds = recordIds.slice(i, i + BATCH_SIZE);
        const batchRecords = await Promise.all(
          batchIds.map(async (recordId) => {
            try {
              const recordValue = await table.getRecordById(recordId);
              return { recordId, fields: recordValue.fields };
            } catch (error) {
              failed += 1;
              errors.push({ recordId, error: getErrorMessage(error) });
              return null;
            }
          })
        );

        const updates = batchRecords
          .filter((record): record is { recordId: string; fields: { [fieldId: string]: IOpenCellValue } } => Boolean(record))
          .map((record) => {
            const sourceAttachments = sourceFieldIds.map((fieldId) => {
              const value = record?.fields?.[fieldId] as IOpenAttachment[] | null | undefined;
              return value || [];
            });
            const targetAttachments = (record?.fields?.[targetFieldId] as IOpenAttachment[] | null | undefined) || [];
            const merged = mergeAttachments(sourceAttachments, targetAttachments, {
              deduplicate: dedupe,
              appendMode,
            });
            return {
              recordId: record!.recordId,
              fields: {
                [targetFieldId]: merged,
              },
            };
          });

        if (updates.length > 0) {
          try {
            await table.setRecords(updates);
            success += updates.length;
          } catch (error) {
            for (const update of updates) {
              try {
                await table.setRecords([update]);
                success += 1;
              } catch (innerError) {
                failed += 1;
                errors.push({ recordId: update.recordId, error: getErrorMessage(innerError) });
              }
            }
          }
        }

        const processed = Math.min(i + batchIds.length, recordIds.length);
        setProgress({ current: processed, total: recordIds.length });
      }
    } finally {
      setProcessing(false);
      setResult({ total: recordIds.length, success, failed });
      setErrorList(errors);
    }
  }, [appendMode, dedupe, getRecordIdsByScope, hasDuplicate, hasEmptySource, hasEmptyTarget, processing, scope, sourceFieldIds, table, t, targetFieldId]);

  const percent = progress.total > 0 ? Math.round((progress.current / progress.total) * 100) : 0;

  return (
    <main className="main">
      <div className="banner-card">
        <div className="banner-title">{t('bannerTitle')}</div>
        <div className="banner-tags">
          <span className="banner-tag">{t('bannerTag1')}</span>
          <span className="banner-tag">{t('bannerTag2')}</span>
          <span className="banner-tag">{t('bannerTag3')}</span>
        </div>
        <div className="banner-footer">
          <div className="company-info">
            <span>{t('developer')}</span>
            <span style={{ fontWeight: 600 }}>{t('company')}</span>
          </div>
          <div className="divider-vertical"></div>
          <a
            className="contact-link"
            href="https://applink.feishu.cn/client/chat/chatter/add_by_link?link_token=a02ia110-e038-442a-a75c-6185667cced4"
            target="_blank"
            rel="noopener noreferrer"
          >
            <IconComment />
            <span>{t('contactUs')}</span>
          </a>
        </div>
      </div>

      <section className="section">
        <span className="section-title">{t('sourceFieldsSection')}</span>
        <div className="field-list">
          {sourceFieldIds.map((fieldId, index) => (
            <div className="field-row" key={`source-${index}`}>
              <div className="field-label">{t('sourceField', { index: index + 1 })}</div>
              <Select
                className="field-select"
                placeholder={t('selectField')}
                value={fieldId || undefined}
                onChange={(value) => handleSourceFieldChange(index, value as string)}
                optionList={fieldOptions}
                filter
                disabled={processing}
                dropdownMatchSelectWidth={true}
              />
              {sourceFieldIds.length > MIN_SOURCE_FIELDS && (
                <Button
                  theme="borderless"
                  type="danger"
                  onClick={() => handleRemoveSourceField(index)}
                  disabled={processing}
                >
                  {t('removeSourceField')}
                </Button>
              )}
            </div>
          ))}
        </div>
        {sourceFieldIds.length < MAX_SOURCE_FIELDS && (
          <Button
            theme="light"
            className="add-field-btn"
            onClick={handleAddSourceField}
            disabled={processing}
          >
            {t('addSourceField')}
          </Button>
        )}
      </section>



      <section className="section">
        <span className="section-title">{t('targetField')}</span>
        <div className="field-row target-field-row">
          <Select
            className="field-select"
            placeholder={t('selectField')}
            value={targetFieldId || undefined}
            onChange={(value) => setTargetFieldId(value as string)}
            optionList={fieldOptions}
            filter
            disabled={processing}
          />
          <Button
            theme="light"
            className="create-target-btn"
            loading={creatingTargetField}
            onClick={handleCreateTargetField}
            disabled={processing}
          >
            {t('createTargetField')}
          </Button>
        </div>
      </section>



      <section className="section">
        <span className="section-title">{t('processOptions')}</span>
        <div className="option-block">
          <div className="option-label">{t('processScope')}</div>
          <div className="scope-radio-group">
            <Radio
              checked={scope === 'selected'}
              disabled={processing}
              onChange={() => handleScopeChange('selected')}
            >
              {t('scopeSelected')}
            </Radio>
            <Radio
              checked={scope === 'view'}
              disabled={processing}
              onChange={() => handleScopeChange('view')}
            >
              {t('scopeView')}
            </Radio>
            <Radio
              checked={scope === 'all'}
              disabled={processing}
              onChange={() => handleScopeChange('all')}
            >
              {t('scopeAll')}
            </Radio>
          </div>
          <div className="helper-row">
            <Typography.Text type="secondary">{t('estimatedCount', { count: estimatedCount || 0 })}</Typography.Text>
            <Typography.Text type="tertiary" className="helper-note">{t('estimateHint')}</Typography.Text>
          </div>
        </div>



        <div className="option-row">
          <Space spacing={12}>
            <Switch checked={dedupe} onChange={setDedupe} disabled={processing} />
            <Typography.Text>{t('deduplicateOption')}</Typography.Text>
          </Space>
        </div>
        <div className="option-row">
          <Space spacing={12}>
            <Switch checked={appendMode} onChange={setAppendMode} disabled={processing} />
            <Typography.Text>{t('appendOption')}</Typography.Text>
          </Space>
        </div>
      </section>



      <section className="section">
        {validationMessages.length > 0 && (
          <div className="validation-box">
            {validationMessages.map((msg) => (
              <Typography.Text key={msg} type="danger">{msg}</Typography.Text>
            ))}
          </div>
        )}
        <Button
          theme="solid"
          type="primary"
          onClick={startMerge}
          loading={processing}
          disabled={processing}
          block
        >
          {processing ? t('processing') : t('startMerge')}
        </Button>

        <div className="progress-block">
          <Typography.Text>{t('progress', { current: progress.current, total: progress.total })}</Typography.Text>
          <Progress percent={percent} showInfo size="large" />
        </div>
      </section>

      {result && (
        <section className="section result-block">
          <Typography.Text strong>{t('complete')}</Typography.Text>
          <div className="result-row">{t('resultTotal', { count: result.total })}</div>
          <div className="result-row">{t('resultSuccess', { count: result.success })}</div>
          <div className="result-row">{t('resultFailed', { count: result.failed })}</div>
          {result.failed > 0 && (
            <Button theme="light" onClick={() => setErrorModalVisible(true)}>
              {t('viewErrors')}
            </Button>
          )}
        </section>
      )}

      <Modal
        title={t('errorDetailTitle')}
        visible={errorModalVisible}
        onCancel={() => setErrorModalVisible(false)}
        onOk={() => setErrorModalVisible(false)}
        okText={t('close')}
        cancelButtonProps={{ style: { display: 'none' } }}
      >
        <div className="error-list">
          {errorList.length === 0 ? (
            <Typography.Text type="secondary">{t('noErrorDetail')}</Typography.Text>
          ) : (
            errorList.map((item) => (
              <div key={`${item.recordId}-${item.error}`} className="error-item">
                <div className="error-id">{item.recordId}</div>
                <div className="error-msg">{item.error}</div>
              </div>
            ))
          )}
        </div>
      </Modal>
    </main>
  );
}
