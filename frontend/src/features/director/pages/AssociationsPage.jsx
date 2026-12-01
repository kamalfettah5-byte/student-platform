import { useEffect, useState } from 'react'
import { Alert, Button, Card, ConfirmDialog, EmptyState, FormField, Input, Modal, Table, Textarea } from '../../../components/ui'
import { useAuth } from '../../../context/AuthContext'
import { useTranslation } from '../../../context/PreferencesContext'
import * as directorService from '../director.service'
import DirectorPageHeader from '../components/DirectorPageHeader'

const EMPTY_DRAFT = { name: '', institution: '', description: '' }

function AssociationsPage() {
  const { currentUser } = useAuth()
  const t = useTranslation()
  const [associations, setAssociations] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [actionError, setActionError] = useState('')
  const [success, setSuccess] = useState('')
  const [reload, setReload] = useState(0)
  const [formOpen, setFormOpen] = useState(false)
  const [editingAssociation, setEditingAssociation] = useState(null)
  const [draft, setDraft] = useState(EMPTY_DRAFT)
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    let active = true
    async function loadAssociations() {
      setLoading(true)
      setError('')
      try {
        const records = await directorService.getAssociations(currentUser.id)
        if (active) setAssociations(records.sort((a, b) => a.name.localeCompare(b.name)))
      } catch (loadError) {
        if (active) setError(loadError.message || 'Associations could not be loaded.')
      } finally {
        if (active) setLoading(false)
      }
    }

    loadAssociations()
    return () => { active = false }
  }, [currentUser.id, reload])

  function openCreateForm() {
    setEditingAssociation(null)
    setDraft(EMPTY_DRAFT)
    setActionError('')
    setFormOpen(true)
  }

  function openEditForm(association) {
    setEditingAssociation(association)
    setDraft({
      name: association.name || '',
      institution: association.institution || '',
      description: association.description || '',
    })
    setActionError('')
    setFormOpen(true)
  }

  async function handleSaveAssociation(event) {
    event.preventDefault()
    setBusy(true)
    setActionError('')
    setSuccess('')
    try {
      if (editingAssociation) {
        const updated = await directorService.updateAssociation(
          editingAssociation.id,
          draft,
          currentUser.id,
        )
        setAssociations((current) => current.map((item) => item.id === updated.id ? updated : item))
        setSuccess(t('{name} was updated.', { name: updated.name }))
      } else {
        const created = await directorService.createAssociation(draft, currentUser.id)
        setAssociations((current) => [...current, created].sort((a, b) => a.name.localeCompare(b.name)))
        setSuccess(t('{name} was added.', { name: created.name }))
      }
      setFormOpen(false)
    } catch (saveError) {
      setActionError(saveError.message || 'The association could not be saved.')
    } finally {
      setBusy(false)
    }
  }

  async function handleDeleteAssociation() {
    if (!deleteTarget) return
    setActionError('')
    setSuccess('')
    try {
      await directorService.deleteAssociation(deleteTarget.id, currentUser.id)
      setAssociations((current) => current.filter((item) => item.id !== deleteTarget.id))
      setSuccess(t('{name} was deleted.', { name: deleteTarget.name }))
    } catch (deleteError) {
      setActionError(deleteError.message || 'The association could not be deleted.')
    } finally {
      setDeleteTarget(null)
    }
  }

  return (
    <div className="mx-auto max-w-7xl space-y-5">
      <DirectorPageHeader
        title={t('Associations')}
        description={t('Manage association profiles and institution details.')}
        action={<Button onClick={openCreateForm}>{t('Add association')}</Button>}
      />

      {error && (
        <Alert
          variant="danger"
          title={t('Associations unavailable')}
          action={<Button size="sm" variant="outline" onClick={() => setReload((count) => count + 1)}>{t('Try again')}</Button>}
        >
          {t(error)}
        </Alert>
      )}
      {actionError && !formOpen && <Alert variant="danger" onClose={() => setActionError('')}>{t(actionError)}</Alert>}
      {success && <Alert variant="success" onClose={() => setSuccess('')}>{t(success)}</Alert>}

      {loading ? (
        <Card role="status" className="text-sm text-slate-500">{t('Loading associations…')}</Card>
      ) : !error && associations.length === 0 ? (
        <Card><EmptyState title={t('No associations')} description={t('Add an association to begin managing it here.')} /></Card>
      ) : !error && (
        <Table aria-label={t('Association records')}>
          <Table.Header>
            <Table.Row>
              <Table.Head>{t('Association')}</Table.Head>
              <Table.Head>{t('Institution')}</Table.Head>
              <Table.Head align="right">{t('Actions')}</Table.Head>
            </Table.Row>
          </Table.Header>
          <Table.Body>
            {associations.map((association) => (
              <Table.Row key={association.id}>
                <Table.Cell>
                  <p className="font-semibold text-slate-900">{association.name}</p>
                  <p className="max-w-md text-xs leading-5 text-slate-500">{association.description || t('No description')}</p>
                </Table.Cell>
                <Table.Cell>{association.institution || t('Not specified')}</Table.Cell>
                <Table.Cell align="right">
                  <div className="flex flex-wrap justify-end gap-2">
                    <Button size="sm" variant="outline" onClick={() => openEditForm(association)}>{t('Edit')}</Button>
                    <Button size="sm" variant="danger" onClick={() => setDeleteTarget(association)}>{t('Delete')}</Button>
                  </div>
                </Table.Cell>
              </Table.Row>
            ))}
          </Table.Body>
        </Table>
      )}

      <Modal
        isOpen={formOpen}
        onClose={() => !busy && setFormOpen(false)}
        title={t(editingAssociation ? 'Edit association' : 'Add association')}
        description={t('Keep the association’s public profile information accurate.')}
      >
        <form className="space-y-4" onSubmit={handleSaveAssociation}>
          <FormField label={t('Association name')} id="association-name" required>
            <Input
              id="association-name"
              value={draft.name}
              onChange={(event) => setDraft((current) => ({ ...current, name: event.target.value }))}
              maxLength={160}
              required
            />
          </FormField>
          <FormField label={t('Institution')} id="association-institution">
            <Input
              id="association-institution"
              value={draft.institution}
              onChange={(event) => setDraft((current) => ({ ...current, institution: event.target.value }))}
            />
          </FormField>
          <FormField label={t('Description')} id="association-description">
            <Textarea
              id="association-description"
              value={draft.description}
              onChange={(event) => setDraft((current) => ({ ...current, description: event.target.value }))}
              rows={4}
            />
          </FormField>
          {actionError && <p role="alert" className="text-sm text-red-700">{t(actionError)}</p>}
          <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
            <Button type="button" variant="outline" disabled={busy} onClick={() => setFormOpen(false)}>{t('Cancel')}</Button>
            <Button type="submit" isLoading={busy}>
              {t(editingAssociation ? 'Save changes' : 'Create association')}
            </Button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        isOpen={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDeleteAssociation}
        title={t('Delete this association?')}
        message={deleteTarget
          ? t('Delete {name}? Associations referenced by users, posts, or events cannot be deleted.', { name: deleteTarget.name })
          : ''}
        confirmText={t('Delete association')}
      />
    </div>
  )
}

export default AssociationsPage
