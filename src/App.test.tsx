import { render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import App from './App.tsx'

test('顯示 hello 標題', () => {
  render(<App />)

  const heading = screen.getByRole('heading', { level: 1 })
  expect(heading.textContent).toBe('Hello, RX19 Game Lab!')
})
