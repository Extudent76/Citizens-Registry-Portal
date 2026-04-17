import React, { useState, useMemo, useCallback } from 'react';
import {
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Typography,
  Box,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  TablePagination,
  IconButton,
  TextField,
  Chip,
  Tooltip,
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import EditIcon from '@mui/icons-material/Edit';
import SaveIcon from '@mui/icons-material/Save';
import CancelIcon from '@mui/icons-material/Cancel';

const PAGE_SIZE = 5;

function deriveColumns(rows) {
  if (!rows || rows.length === 0) return [];
  const skip = new Set(['id', 'citizenId']);
  return Object.keys(rows[0]).filter((k) => !skip.has(k));
}

function formatCell(value) {
  if (value === null || value === undefined) return '—';
  if (typeof value === 'boolean') return value ? 'Да' : 'Нет';
  if (typeof value === 'number') return value.toLocaleString('ru-RU');
  if (typeof value === 'string' && /^\d{4}-\d{2}-\d{2}/.test(value)) {
    const [y, m, d] = value.split('T')[0].split('-');
    return `${d}.${m}.${y}`;
  }
  return String(value);
}

function RelatedTable({ title, rows = [], icon, onSave }) {
  const [expanded, setExpanded] = useState(false);
  const [page, setPage] = useState(0);
  const [editingIndex, setEditingIndex] = useState(null);
  const [editValues, setEditValues] = useState({});

  const columns = useMemo(() => deriveColumns(rows), [rows]);
  const hasPagination = rows.length > PAGE_SIZE;

  const pageRows = useMemo(
    () => rows.slice(page * PAGE_SIZE, page * PAGE_SIZE + PAGE_SIZE),
    [rows, page]
  );

  const handleExpand = useCallback((_, isExpanded) => {
    setExpanded(isExpanded);
    if (!isExpanded) {
      setEditingIndex(null);
      setEditValues({});
    }
  }, []);

  const startEdit = useCallback((localIdx, row) => {
    setEditingIndex(localIdx);
    setEditValues({ ...row });
  }, []);

  const cancelEdit = useCallback(() => {
    setEditingIndex(null);
    setEditValues({});
  }, []);

  const saveEdit = useCallback((localIdx) => {
    const globalIdx = page * PAGE_SIZE + localIdx;
    onSave?.(globalIdx, editValues);
    setEditingIndex(null);
    setEditValues({});
  }, [page, editValues, onSave]);

  const handleCellChange = useCallback((col, value) => {
    setEditValues((prev) => ({ ...prev, [col]: value }));
  }, []);

  return (
    <Accordion
      expanded={expanded}
      onChange={handleExpand}
      disableGutters
      elevation={0}
      sx={{ border: '1px solid', borderColor: 'divider', mb: 1, borderRadius: 1, '&:before': { display: 'none' } }}
    >
      <AccordionSummary
        expandIcon={<ExpandMoreIcon />}
        sx={{ bgcolor: 'grey.50', borderRadius: 1, minHeight: 44, '&.Mui-expanded': { minHeight: 44 } }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          {icon}
          <Typography variant="subtitle2" fontWeight={600}>{title}</Typography>
          <Chip label={rows.length} size="small" color="primary" variant="outlined" sx={{ ml: 1 }} />
        </Box>
      </AccordionSummary>

      <AccordionDetails sx={{ p: 0 }}>
        {rows.length === 0 ? (
          <Typography variant="body2" color="text.secondary" sx={{ p: 2 }}>
            Нет записей
          </Typography>
        ) : (
          <>
            <Box sx={{ overflowX: 'auto' }}>
              <Table size="small">
                <TableHead>
                  <TableRow sx={{ bgcolor: 'grey.100' }}>
                    {columns.map((col) => (
                      <TableCell key={col} sx={{ fontWeight: 600, whiteSpace: 'nowrap', fontSize: '0.75rem' }}>
                        {col}
                      </TableCell>
                    ))}
                    <TableCell sx={{ fontWeight: 600, width: 80 }}>Действия</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {pageRows.map((row, localIdx) => (
                    <TableRow key={row.id ?? localIdx} hover>
                      {columns.map((col) => (
                        <TableCell key={col} sx={{ fontSize: '0.75rem', maxWidth: 160, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                          {editingIndex === localIdx ? (
                            <TextField
                              size="small"
                              value={editValues[col] ?? ''}
                              onChange={(e) => handleCellChange(col, e.target.value)}
                              variant="standard"
                              sx={{ minWidth: 80 }}
                            />
                          ) : (
                            <Tooltip title={formatCell(row[col])} placement="top">
                              <span>{formatCell(row[col])}</span>
                            </Tooltip>
                          )}
                        </TableCell>
                      ))}
                      <TableCell>
                        {editingIndex === localIdx ? (
                          <>
                            <IconButton size="small" color="primary" onClick={() => saveEdit(localIdx)} aria-label="Сохранить">
                              <SaveIcon fontSize="small" />
                            </IconButton>
                            <IconButton size="small" onClick={cancelEdit} aria-label="Отмена">
                              <CancelIcon fontSize="small" />
                            </IconButton>
                          </>
                        ) : (
                          <IconButton size="small" onClick={() => startEdit(localIdx, row)} aria-label="Редактировать">
                            <EditIcon fontSize="small" />
                          </IconButton>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Box>

            {hasPagination && (
              <TablePagination
                component="div"
                count={rows.length}
                page={page}
                onPageChange={(_, newPage) => { setPage(newPage); setEditingIndex(null); }}
                rowsPerPage={PAGE_SIZE}
                rowsPerPageOptions={[PAGE_SIZE]}
                labelDisplayedRows={({ from, to, count }) => `${from}–${to} из ${count}`}
              />
            )}
          </>
        )}
      </AccordionDetails>
    </Accordion>
  );
}

export default RelatedTable;
