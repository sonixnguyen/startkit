import { createRootRoute, Link, Outlet } from '@tanstack/react-router'

export const Route = createRootRoute({
  component: () => (
    <div style={{ maxWidth: 600, margin: '0 auto', padding: '0 16px' }}>
      <nav style={{ padding: '16px 0', borderBottom: '1px solid #eee', marginBottom: 24 }}>
        <Link to="/" style={{ marginRight: 16, textDecoration: 'none' }}>
          🏠 Home
        </Link>
        <Link to="/about" style={{ textDecoration: 'none' }}>
          ℹ️ About
        </Link>
      </nav>

      <Outlet />
    </div>
  ),
})
