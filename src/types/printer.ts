import type {
    PrintItem,
    PrintTextStyle
} from '../services/printerService'

/** Text formatting */
export type PreviewTextStyle = PrintTextStyle

/** Internal editor item */
export type EditorItem = Required<PrintItem> & {
    id: number
}

/** Print history entry */
export interface HistoryEntry {
    id: number
    items: Required<PrintItem>[]
    copies: number
    ok: boolean
    time: string
}

/** SVG bounding box */
export interface Box {
    x: number
    y: number
    width: number
    height: number
}

/** Editor navigation */
export type EditorSection =
    | 'text'
    | 'grid'
    | 'copies'

export type ActiveEditorSection =
    EditorSection | null