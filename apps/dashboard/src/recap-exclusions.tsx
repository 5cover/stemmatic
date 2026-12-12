import { useMemo, useRef, useState } from 'preact/hooks'
import type { AnalysisScope } from './analysis-scope.js'
import type { ProjectNames } from './project-identity.js'
import { Disclosure, Status } from './ui.js'
import { useWorkerQuery } from './use-worker-query.js'
import type { WorkerClient } from './worker-client.js'
import type { RecapConversation } from './worker-protocol.js'

const pageSize = 8

export function RecapExclusions({
  scope,
  client,
  names,
  exclusions,
  onChange,
}: {
  scope: AnalysisScope
  client: WorkerClient
  names: ProjectNames
  exclusions: readonly RecapConversation[]
  onChange: (exclusions: RecapConversation[]) => void
}) {
  const [opened, setOpened] = useState(false)
  const [query, setQuery] = useState('')
  const [page, setPage] = useState(0)
  const search = useRef<HTMLInputElement>(null)
  const request = useMemo(() => (opened ? { type: 'recap-conversations' as const, scope } : undefined), [opened, scope])
  const state = useWorkerQuery(client, request)
  const excludedIds = new Set(exclusions.map(chat => chat.id))
  const projectName = (id: string) => names[id] || id || 'Unassigned'
  const needle = query.trim().toLocaleLowerCase()
  const conversations = state.kind === 'ready' ? state.value.conversations : []
  const matches = needle
    ? conversations.filter(chat =>
        [chat.title || 'Untitled chat', projectName(chat.projectId), chat.id].some(value =>
          value.toLocaleLowerCase().includes(needle)
        )
      )
    : conversations
  const currentPage = Math.min(page, Math.max(0, Math.ceil(matches.length / pageSize) - 1))
  const offset = currentPage * pageSize
  return (
    <div class="full-row">
      <Disclosure title={`Exclude conversations (${exclusions.length} excluded)`} onOpen={() => setOpened(true)}>
        <p>
          Excluded conversations do not contribute messages or statistics to the recap. Exclusions stay in place when
          you change the evidence scope.
        </p>
        <label>
          Search conversations by title or project
          <input
            ref={search}
            type="search"
            value={query}
            onInput={event => {
              setQuery(event.currentTarget.value)
              setPage(0)
            }}
            onKeyDown={event => {
              if (event.key === 'Enter' && !event.isComposing) event.preventDefault()
            }}
          />
        </label>
        {state.kind === 'loading' && <p role="status">Finding conversations in the evidence scope...</p>}
        {state.kind === 'error' && <Status title="Conversations unavailable" detail={state.message} error />}
        {state.kind === 'ready' && (
          <>
            <p role="status">
              {matches.length === 0
                ? 'No matching conversations in the evidence scope.'
                : `${offset + 1}-${Math.min(offset + pageSize, matches.length)} of ${matches.length.toLocaleString()} matching conversations in the evidence scope, latest activity first.`}
            </p>
            {matches.length > 0 && (
              <ul class="recap-conversation-list" aria-label="Matching conversations">
                {matches.slice(offset, offset + pageSize).map(chat => (
                  <li key={chat.id}>
                    <label class="recap-conversation-row">
                      <input
                        type="checkbox"
                        checked={excludedIds.has(chat.id)}
                        onChange={event =>
                          onChange(
                            event.currentTarget.checked
                              ? [...exclusions, chat]
                              : exclusions.filter(item => item.id !== chat.id)
                          )
                        }
                      />
                      <span class="recap-conversation-label">
                        Exclude {chat.title || 'Untitled chat'}
                        <small>
                          {projectName(chat.projectId)} / Active {chat.lastMessageDay}
                        </small>
                      </span>
                    </label>
                  </li>
                ))}
              </ul>
            )}
            {matches.length > pageSize && (
              <nav class="pagination" aria-label="Matching conversation pages">
                <button
                  class="ui-button"
                  type="button"
                  disabled={currentPage === 0}
                  onClick={() => setPage(currentPage - 1)}>
                  Previous
                </button>
                <button
                  class="ui-button"
                  type="button"
                  disabled={offset + pageSize >= matches.length}
                  onClick={() => setPage(currentPage + 1)}>
                  Next
                </button>
              </nav>
            )}
          </>
        )}
        {exclusions.length > 0 && (
          <>
            <h3>Excluded from recap</h3>
            <ul class="recap-conversation-list" aria-label="Excluded conversations">
              {exclusions.map(chat => (
                <li class="recap-conversation-row" key={chat.id}>
                  <span class="recap-conversation-label">
                    {chat.title || 'Untitled chat'}
                    <small>
                      {projectName(chat.projectId)} / Active {chat.lastMessageDay}
                    </small>
                  </span>
                  <button
                    class="ui-button"
                    type="button"
                    aria-label={`Include ${chat.title || 'Untitled chat'} (${projectName(chat.projectId)}, ${chat.lastMessageDay})`}
                    onClick={() => {
                      onChange(exclusions.filter(item => item.id !== chat.id))
                      search.current?.focus()
                    }}>
                    Include
                  </button>
                </li>
              ))}
            </ul>
          </>
        )}
      </Disclosure>
    </div>
  )
}
