import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/about')({
  component: () => (
    <div>
      <h1>ℹ️ About</h1>
      <p>Saas Starter Kit - React + Express</p>
    </div>
  ),
})
