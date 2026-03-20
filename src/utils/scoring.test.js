import { describe, it, expect } from 'vitest'
import { validateGroup, isAllValid, calcScores, getDominantType } from './scoring'
import { questions } from '../data/questions'

describe('validateGroup', () => {
  it('returns true for a valid set {1,3,5,7}', () => {
    expect(validateGroup({ D: 1, I: 3, S: 5, C: 7 })).toBe(true)
  })
  it('returns true regardless of key order', () => {
    expect(validateGroup({ C: 7, D: 5, S: 1, I: 3 })).toBe(true)
  })
  it('returns false when a value is not in [1,3,5,7]', () => {
    expect(validateGroup({ D: 2, I: 3, S: 5, C: 7 })).toBe(false)
  })
  it('returns false when values are duplicated', () => {
    expect(validateGroup({ D: 7, I: 7, S: 1, C: 3 })).toBe(false)
  })
  it('returns false when fewer than 4 values', () => {
    expect(validateGroup({ D: 1, I: 3, S: 5 })).toBe(false)
  })
  it('returns false for empty object', () => {
    expect(validateGroup({})).toBe(false)
  })
})

describe('isAllValid', () => {
  it('returns false when answers is empty', () => {
    expect(isAllValid({}, questions)).toBe(false)
  })
  it('returns true when all 7 groups are valid', () => {
    const answers = {}
    questions.forEach(q => { answers[q.id] = { D: 1, I: 3, S: 5, C: 7 } })
    expect(isAllValid(answers, questions)).toBe(true)
  })
  it('returns false when one group is missing', () => {
    const answers = {}
    questions.slice(0, 6).forEach(q => { answers[q.id] = { D: 1, I: 3, S: 5, C: 7 } })
    expect(isAllValid(answers, questions)).toBe(false)
  })
})

describe('calcScores', () => {
  it('sums each key across all groups', () => {
    const answers = {}
    questions.forEach(q => { answers[q.id] = { D: 7, I: 5, S: 3, C: 1 } })
    const scores = calcScores(answers)
    expect(scores.D).toBe(49)
    expect(scores.I).toBe(35)
    expect(scores.S).toBe(21)
    expect(scores.C).toBe(7)
  })
  it('minimum score per dimension is 7', () => {
    const answers = {}
    questions.forEach(q => { answers[q.id] = { D: 1, I: 3, S: 5, C: 7 } })
    const scores = calcScores(answers)
    expect(scores.D).toBe(7)
    expect(scores.C).toBe(49)
  })
})

describe('getDominantType', () => {
  it('returns the key with the highest score', () => {
    expect(getDominantType({ D: 38, I: 28, S: 22, C: 42 })).toBe('C')
  })
  it('returns D when all scores are equal (tie-breaks to first found)', () => {
    expect(getDominantType({ D: 20, I: 20, S: 20, C: 20 })).toBe('D')
  })
  it('correctly identifies each type as dominant', () => {
    expect(getDominantType({ D: 49, I: 7, S: 7, C: 7 })).toBe('D')
    expect(getDominantType({ D: 7, I: 49, S: 7, C: 7 })).toBe('I')
    expect(getDominantType({ D: 7, I: 7, S: 49, C: 7 })).toBe('S')
    expect(getDominantType({ D: 7, I: 7, S: 7, C: 49 })).toBe('C')
  })
})
