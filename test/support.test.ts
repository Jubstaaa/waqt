import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'

import { FAQ_INDEXES } from '../lib/support'

interface Messages {
    support: {
        faq: { items: Record<string, { answer: string; question: string }> }
    }
}

const MESSAGES_DIR = join(import.meta.dirname, '..', 'messages')

describe('FAQ_INDEXES', () => {
    it('counts from zero', () => {
        expect(FAQ_INDEXES).toEqual([0, 1, 2, 3, 4, 5, 6])
    })

    it.each(readdirSync(MESSAGES_DIR))('%s has every FAQ entry', file => {
        const messages = JSON.parse(
            readFileSync(join(MESSAGES_DIR, file), 'utf8')
        ) as Messages
        const { items } = messages.support.faq

        expect(Object.keys(items).toSorted()).toEqual(FAQ_INDEXES.map(String))

        for (const index of FAQ_INDEXES) {
            expect(items[index]?.question).toBeTruthy()
            expect(items[index]?.answer).toBeTruthy()
        }
    })
})
