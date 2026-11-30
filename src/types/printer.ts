import type {
    PrintItem
} from '../services/printerService'

import type {
    TextElement,
    LabelTextStyle
} from './label'

/* ==================================================
   TEXT FORMATTING
   ================================================== */

export type PreviewTextStyle = LabelTextStyle

/* ==================================================
   EDITOR ITEM
   ================================================== */

export type EditorItem = TextElement

/* ==================================================
   PRINT HISTORY
   ================================================== */

export interface HistoryEntry {
    id: number

    items: Required<PrintItem>[]

    copies: number

    ok: boolean

    time: string
}

/* ==================================================
   BOUNDING BOX
   ================================================== */

export interface Box {
    x: number
    y: number
    width: number
    height: number
}

/* ==================================================
   EDITOR NAVIGATION
   ================================================== */

export type EditorSection =
    | 'text'
    | 'grid'
    | 'copies'

export type ActiveEditorSection =
    EditorSection | null