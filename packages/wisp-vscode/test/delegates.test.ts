import { describe, expect, test } from 'vitest'
import { dispatch } from '../src/core/commands.js'
import type { DelegateCommand, EditorState } from '../src/core/types.js'

function state(pending?: string[]): EditorState {
  return {
    text: 'abc\n',
    mode: 'normal',
    selections: [{ anchor: 0, head: 0 }],
    primary: 0,
    pending,
  }
}

const cases: Array<{ keys: string[]; command: DelegateCommand }> = [
  { keys: ['u'], command: 'undo' },
  { keys: ['U'], command: 'redo' },
  { keys: ['/'], command: 'find.open' },
  { keys: ['?'], command: 'find.prevOpen' },
  { keys: ['*'], command: 'search.selection' },
  { keys: ['s'], command: 'search.selectInSelections' },
  { keys: ['n'], command: 'find.next' },
  { keys: ['N'], command: 'find.prev' },
  { keys: ['g', 'd'], command: 'lsp.definition' },
  { keys: ['g', 'r'], command: 'lsp.references' },
  { keys: ['space', '/'], command: 'search.workspace' },
  { keys: ['space', 'f'], command: 'file.quickOpen' },
  { keys: ['space', 'b'], command: 'buffer.quickOpen' },
  { keys: ['space', '?'], command: 'command.palette' },
  { keys: ['space', 'c'], command: 'comment.toggle' },
  { keys: ['space', 'r'], command: 'lsp.rename' },
  { keys: ['space', 'a'], command: 'lsp.codeActions' },
  { keys: ['space', 'k'], command: 'lsp.hover' },
  { keys: ['space', 'h'], command: 'lsp.selectReferences' },
  { keys: ['space', 's'], command: 'symbol.document' },
  { keys: ['space', 'd'], command: 'diagnostic.picker' },
  { keys: ['space', 'y'], command: 'clipboard.yank' },
  { keys: ['space', 'p'], command: 'clipboard.pasteAfter' },
  { keys: ['space', 'P'], command: 'clipboard.pasteBefore' },
  { keys: [':', 'w', 'enter'], command: 'file.save' },
  { keys: [':', 'w', '!', 'enter'], command: 'file.save' },
  { keys: [':', 'w', 'a', 'enter'], command: 'file.saveAll' },
  { keys: [':', 'w', 'a', '!', 'enter'], command: 'file.saveAll' },
  { keys: [':', 'q', 'enter'], command: 'file.close' },
  { keys: [':', 'q', '!', 'enter'], command: 'file.forceClose' },
  { keys: [':', 'q', 'a', 'enter'], command: 'file.closeAll' },
  { keys: [':', 'q', 'a', '!', 'enter'], command: 'file.forceCloseAll' },
  { keys: [':', 'w', 'q', 'enter'], command: 'file.saveAndClose' },
  { keys: [':', 'w', 'q', '!', 'enter'], command: 'file.saveAndForceClose' },
  { keys: [':', 'w', 'q', 'a', 'enter'], command: 'file.saveAllAndCloseAll' },
  { keys: [':', 'w', 'q', 'a', '!', 'enter'], command: 'file.saveAllAndCloseAll' },
  { keys: [']', 'd'], command: 'diagnostic.next' },
  { keys: ['[', 'd'], command: 'diagnostic.prev' },
  { keys: [']', 'D'], command: 'diagnostic.last' },
  { keys: ['[', 'D'], command: 'diagnostic.first' },
  { keys: ['z', 'f'], command: 'fold.close' },
  { keys: ['z', 'o'], command: 'fold.open' },
  { keys: ['ctrl-u'], command: 'page.halfUp' },
  { keys: ['ctrl-d'], command: 'page.halfDown' },
  { keys: ['>'], command: 'edit.indent' },
  { keys: ['<'], command: 'edit.unindent' },
  { keys: ['='], command: 'edit.format' },
  { keys: ['J'], command: 'edit.joinLines' },
  { keys: ['alt-o'], command: 'selection.expand' },
  { keys: ['alt-up'], command: 'selection.expand' },
  { keys: ['alt-i'], command: 'selection.shrink' },
  { keys: ['alt-down'], command: 'selection.shrink' },
  { keys: ['ctrl-o'], command: 'jump.back' },
  { keys: ['ctrl-i'], command: 'jump.forward' },
  { keys: ['ctrl-c'], command: 'comment.toggle' },
  { keys: ['g', 'y'], command: 'lsp.typeDefinition' },
  { keys: ['g', 'i'], command: 'lsp.implementation' },
  { keys: ['g', 'n'], command: 'buffer.next' },
  { keys: ['g', 'p'], command: 'buffer.prev' },
  { keys: ['g', 'a'], command: 'buffer.lastAccessed' },
  { keys: ['g', '.'], command: 'edit.lastModification' },
  { keys: ['g', 't'], command: 'window.top' },
  { keys: ['g', 'c'], command: 'window.center' },
  { keys: ['g', 'b'], command: 'window.bottom' },
  { keys: ['z', 'z'], command: 'view.center' },
  { keys: ['z', 'c'], command: 'view.center' },
  { keys: ['z', 't'], command: 'view.top' },
  { keys: ['z', 'b'], command: 'view.bottom' },
  { keys: ['z', 'j'], command: 'view.scrollDown' },
  { keys: ['z', 'k'], command: 'view.scrollUp' },
  { keys: [']', 'g'], command: 'change.next' },
  { keys: ['[', 'g'], command: 'change.prev' },
  { keys: ['space', 'F'], command: 'file.quickOpen' },
  { keys: ['space', 'S'], command: 'symbol.workspace' },
  { keys: ['space', 'D'], command: 'diagnostic.workspace' },
  { keys: ['space', 'g'], command: 'scm.changedFiles' },
  { keys: ['space', 'C'], command: 'comment.block' },
  { keys: ['space', 'w', 'w'], command: 'group.next' },
  { keys: ['space', 'w', 's'], command: 'group.splitDown' },
  { keys: ['space', 'w', 'v'], command: 'group.splitRight' },
  { keys: ['space', 'w', 't'], command: 'group.transpose' },
  { keys: ['space', 'w', 'q'], command: 'group.close' },
  { keys: ['space', 'w', 'o'], command: 'group.only' },
  { keys: ['space', 'w', 'h'], command: 'group.focusLeft' },
  { keys: ['space', 'w', 'j'], command: 'group.focusDown' },
  { keys: ['space', 'w', 'k'], command: 'group.focusUp' },
  { keys: ['space', 'w', 'l'], command: 'group.focusRight' },
  { keys: ['space', 'w', 'H'], command: 'group.moveLeft' },
  { keys: ['space', 'w', 'J'], command: 'group.moveDown' },
  { keys: ['space', 'w', 'K'], command: 'group.moveUp' },
  { keys: ['space', 'w', 'L'], command: 'group.moveRight' },
  { keys: ['S'], command: 'selection.split' },
  { keys: ['K'], command: 'selection.keep' },
  { keys: ['alt-K'], command: 'selection.remove' },
  { keys: ['&'], command: 'selection.align' },
]

describe('delegate dispatch', () => {
  for (const c of cases) {
    test(`${c.keys.join(' ')} delegates to ${c.command}`, () => {
      let current = state()
      let result = dispatch(current, c.keys[0]!)
      for (let i = 1; i < c.keys.length; i++) {
        current = result.state
        result = dispatch(current, c.keys[i]!)
      }

      expect(result.kind).toBe('delegate')
      if (result.kind === 'delegate') {
        expect(result.command).toBe(c.command)
        expect(result.state.pending).toBeUndefined()
      }
    })
  }

  test('insert mode does not delegate printable keys', () => {
    const result = dispatch({ ...state(), mode: 'insert' }, 'u')
    expect(result.kind).toBe('state')
  })
})
