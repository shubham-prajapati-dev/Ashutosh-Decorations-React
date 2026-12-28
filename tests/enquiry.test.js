import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { events, looks, services, photo } from '../src/content.js'
import { enquiryDetails, localDay, validNumber } from '../src/enquiry.js'

const sample = {
  name: 'A & B',
  phone: '+91 00000 00000',
  venue: 'Garden #2, A+B',
  event: 'Wedding',
  ideas: 'Roses & jasmine\nमंडप',
  date: '2030-02-12',
}

test('Every gallery design and service has a local image and selectable event type', () => {
  for (const item of [...services, ...looks]) {
    assert.ok(events.includes(item.event))
    assert.ok(existsSync('public/' + photo(item.image)))
    assert.ok(item.alt)
  }
})

for (const look of looks) {
  test('Enquiry links for ' + look.title, () => {
    for (const date of ['', sample.date]) {
      const result = enquiryDetails({ ...sample, event: look.event, date }, look.title)
      const wa = new URL(result.whatsapp)
      const email = new URL(result.email)
      assert.equal(wa.origin + wa.pathname, 'https://wa.me/919140085637')
      assert.equal(email.protocol + email.pathname, 'mailto:ashutoshdecorations@gmail.com')
      assert.equal(wa.searchParams.get('text'), result.message)
      assert.equal(email.searchParams.get('body').replaceAll('\r\n', '\n'), result.message)
      assert.ok(email.searchParams.get('subject').includes(look.event))
      for (const part of [sample.name, sample.phone, sample.venue, sample.ideas, look.title, look.event,
        date ? '12 February 2030' : 'To be decided']) {
        assert.ok(result.message.includes(part), part)
      }
    }
  })
}

test('Phone validation, local calendar day and blank optional fields', () => {
  assert.equal(localDay(new Date(2030, 0, 2, 0, 5)), '2030-01-02')
  assert.ok(validNumber('+91 91400 85637'))
  assert.ok(validNumber('9140085637'))
  for (const value of ['', '1234', '9988x777888', '12345678901234567']) assert.ok(!validNumber(value))
  const { message } = enquiryDetails({ ...sample, ideas: '' }, '')
  assert.doesNotMatch(message, /Gallery inspiration|Décor ideas/)
})

