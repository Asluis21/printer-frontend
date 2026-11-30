import { client } from '../api/client'

/** Label configuration */
export const LABEL_WIDTH = 811
export const LABEL_HEIGHT = 598
export const DOTS_PER_MM = 8

export const MAX_ITEMS = 50
export const MAX_COPIES = 99

/** Available printer fonts */
export const FONTS = [
    'Univers',
    'Univers Bold',
    'Univers Condensed Bold',
    'Univers Extra Condensed',
    'CG Times',
    'CG Times Bold',
    'Century Schoolbook Roman',
    'Dutch 801 Roman',
    'CG Triumvirate Condensed Bold',
    'Andale Mono',
    'Andale Mono Bold',
    'Monospace 821',
    'Monospace 821 Bold',
    'Letter Gothic',
    'OCR A',
    'OCR B',
] as const

/** Additional text formatting */
export interface PrintTextStyle {
    italic: boolean
    underline: boolean
    color: string
}

export const DEFAULT_TEXT_STYLE: PrintTextStyle = {
    italic: false,
    underline: false,
    color: '#111111'
}

/** One text on the label */
export interface PrintItem {
    text: string
    x: number
    y: number
    dir?: number
    font?: string
    fontSize?: number
    style?: PrintTextStyle
}

/** Print job configuration */
export interface PrintJob {
    copies?: number
    items: PrintItem[]
}

/** Normalized request body */
export interface PrintPayload {
    copies: number
    items: Required<PrintItem>[]
}

/** Printer endpoints */
const endpointPrinter = '/printer'

export const PRINT_ENDPOINT = `${endpointPrinter}/print`

export const getPrintEndpoint = (): string =>
    client.getUri({
        url: PRINT_ENDPOINT
    })

/** Build the request body */
export const buildPrintPayload = (
    job: PrintJob
): PrintPayload => ({
    copies: Number(job.copies) || 1,

    items: job.items.map(item => ({
        text: item.text,

        x: Number(item.x),
        y: Number(item.y),

        dir: Number(item.dir) || 1,

        font: item.font || 'Univers',

        fontSize: Number(item.fontSize) || 12,

        style: {
            italic:
                item.style?.italic
                ?? DEFAULT_TEXT_STYLE.italic,

            underline:
                item.style?.underline
                ?? DEFAULT_TEXT_STYLE.underline,

            color:
                item.style?.color
                ?? DEFAULT_TEXT_STYLE.color
        }
    }))
})

/** Send a print job to the backend */
export const print = async (
    job: PrintJob
): Promise<void> => {
    await client.post(
        PRINT_ENDPOINT,
        buildPrintPayload(job)
    )
}