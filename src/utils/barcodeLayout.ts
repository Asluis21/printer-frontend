import JsBarcode from 'jsbarcode'

import type { BarcodeElement } from '../types/label'

/* ---------- Barcode preview ---------- */

export interface BarcodeLayout {
    src: string
    width: number
    height: number
}

/* ---------- Barcode generation ---------- */

export const createBarcodeLayout = (
    element: BarcodeElement
): BarcodeLayout | null => {

    if (
        !element.value.trim() ||
        element.format !== 'CODE128' ||
        !Number.isFinite(element.moduleWidth) ||
        !Number.isFinite(element.height) ||
        element.moduleWidth <= 0 ||
        element.height <= 0
    ) return null

    try {

        const svg = document.createElementNS(
            'http://www.w3.org/2000/svg',
            'svg'
        )

        const quietZone =
            element.moduleWidth * 10

        JsBarcode(svg, element.value, {
            format: 'CODE128',

            width: element.moduleWidth,
            height: element.height,

            displayValue: element.showText,

            font: 'monospace',
            fontSize: 14,

            textMargin: 4,
            textAlign: 'center',

            margin: 0,
            marginLeft: quietZone,
            marginRight: quietZone,

            background: '#ffffff',
            lineColor: '#000000'
        })

        const width = Number.parseFloat(
            svg.getAttribute('width') ?? '0'
        )

        const height = Number.parseFloat(
            svg.getAttribute('height') ?? '0'
        )

        if (
            !Number.isFinite(width) ||
            !Number.isFinite(height) ||
            width <= 0 ||
            height <= 0
        ) return null

        const content =
            new XMLSerializer()
                .serializeToString(svg)

        return {
            src:
                'data:image/svg+xml;charset=utf-8,' +
                encodeURIComponent(content),

            width,
            height
        }

    } catch {
        return null
    }
}