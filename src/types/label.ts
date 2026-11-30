/* ==================================================
   BASE ELEMENT
   ================================================== */

export interface BaseElement {
    id: number

    x: number
    y: number

    /** 1 = 0°, 2 = 90°, 3 = 180°, 4 = 270° */
    dir: number

    locked: boolean
    visible: boolean
}

/* ==================================================
   TEXT ELEMENT
   ================================================== */

export interface LabelTextStyle {
    italic: boolean
    underline: boolean
    color: string
}

export interface TextElement extends BaseElement {
    type: 'text'

    text: string

    font: string
    fontSize: number

    style: LabelTextStyle
}

/* ==================================================
   BARCODE ELEMENT
   ================================================== */

export type BarcodeFormat =
    | 'CODE128'
    | 'CODE39'
    | 'EAN13'
    | 'EAN8'
    | 'UPC'

export interface BarcodeElement extends BaseElement {
    type: 'barcode'

    value: string

    format: BarcodeFormat

    moduleWidth: number
    height: number

    showText: boolean
}

/* ==================================================
   QR CODE ELEMENT
   ================================================== */

export type QRErrorCorrection =
    | 'L'
    | 'M'
    | 'Q'
    | 'H'

export interface QRCodeElement extends BaseElement {
    type: 'qr'

    value: string

    moduleSize: number

    errorCorrection: QRErrorCorrection
}

/* ==================================================
   DATA MATRIX ELEMENT
   ================================================== */

export interface DataMatrixElement extends BaseElement {
    type: 'datamatrix'

    value: string

    moduleSize: number
}

/* ==================================================
   IMAGE ELEMENT
   ================================================== */

export interface ImageElement extends BaseElement {
    type: 'image'

    assetId: string

    width: number
    height: number

    preserveAspectRatio: boolean
}

/* ==================================================
   RECTANGLE ELEMENT
   ================================================== */

export interface RectangleElement extends BaseElement {
    type: 'rectangle'

    width: number
    height: number

    stroke: string
    strokeWidth: number

    fill: string
}

/* ==================================================
   CIRCLE ELEMENT
   ================================================== */

export interface CircleElement extends BaseElement {
    type: 'circle'

    radius: number

    stroke: string
    strokeWidth: number

    fill: string
}

/* ==================================================
   LINE ELEMENT
   ================================================== */

export interface LineElement extends BaseElement {
    type: 'line'

    dx: number
    dy: number

    stroke: string
    strokeWidth: number
}

/* ==================================================
   LABEL ELEMENT UNION
   ================================================== */

export type LabelElement =
    | TextElement
    | BarcodeElement
    | QRCodeElement
    | DataMatrixElement
    | ImageElement
    | RectangleElement
    | CircleElement
    | LineElement

export type LabelElementType = LabelElement['type']

/* ==================================================
   LABEL DOCUMENT
   ================================================== */

export interface LabelDocument {
    schemaVersion: 1

    widthDots: number
    heightDots: number

    dpi: number

    elements: LabelElement[]
}