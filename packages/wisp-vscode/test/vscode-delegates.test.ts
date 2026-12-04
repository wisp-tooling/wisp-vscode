import { describe, expect, test } from 'vitest'
import { delegateCommands, type AdapterCommand } from '../src/vscode/delegates.js'
import type { DelegateCommand } from '../src/core/types.js'

const expected: Exclude<DelegateCommand, AdapterCommand>[] = [
  'undo',
  'redo',
  'find.open',
  'find.prevOpen',
  'find.next',
  'find.prev',
  'search.selection',
  'search.selectInSelections',
  'search.workspace',
  'clipboard.yank',
  'clipboard.pasteAfter',
  'clipboard.pasteBefore',
  'file.quickOpen',
  'buffer.quickOpen',
  'command.palette',
  'comment.toggle',
  'lsp.definition',
  'lsp.references',
  'lsp.rename',
  'lsp.codeActions',
  'lsp.hover',
  'lsp.selectReferences',
  'symbol.document',
  'diagnostic.picker',
  'file.save',
  'file.saveAll',
  'file.close',
  'file.forceClose',
  'file.saveAndClose',
  'file.saveAndForceClose',
  'file.closeAll',
  'file.forceCloseAll',
  'file.saveAllAndCloseAll',
  'diagnostic.next',
  'diagnostic.prev',
  'diagnostic.first',
  'diagnostic.last',
  'fold.close',
  'fold.open',
  'page.halfUp',
  'page.halfDown',
  'edit.indent',
  'edit.unindent',
  'edit.format',
  'edit.joinLines',
  'edit.lastModification',
  'selection.expand',
  'selection.shrink',
  'jump.back',
  'jump.forward',
  'comment.block',
  'lsp.typeDefinition',
  'lsp.implementation',
  'buffer.next',
  'buffer.prev',
  'buffer.lastAccessed',
  'view.top',
  'view.center',
  'view.bottom',
  'view.scrollUp',
  'view.scrollDown',
  'change.next',
  'change.prev',
  'symbol.workspace',
  'diagnostic.workspace',
  'scm.changedFiles',
]

describe('vscode delegate command map', () => {
  test('maps every delegate command', () => {
    expect(Object.keys(delegateCommands).sort()).toEqual([...expected].sort())
  })

  test('all mapped command ids are non-empty', () => {
    for (const id of Object.values(delegateCommands)) {
      expect(id.length).toBeGreaterThan(0)
    }
  })
})
