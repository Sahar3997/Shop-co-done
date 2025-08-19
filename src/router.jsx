import { createRouter,  Outlet } from '@tanstack/react-router'
import { createRootRoute, createRoute } from '@tanstack/react-router'
import Navbar from './components/Navbar.jsx';
import Cart from './components/Cart.jsx'
import CategoryPage from './components/CategoryPage.jsx'
import ProductDetailPage from './components/ProductDetailPage.jsx'
import App from './App.jsx'

const rootRoute = createRootRoute({
  component: () => (
    <div>
      <Navbar/>
      <hr />
      <Outlet />
    </div>
  ),
})

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: App,
})

const aboutRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/viewall',
  component: CategoryPage,
})
const cartRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/cart',
  component:Cart,
})
const productdeatelRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/shop',
  component:ProductDetailPage,
})
const routeTree = rootRoute.addChildren([indexRoute, aboutRoute,cartRoute,productdeatelRoute])

export const router = createRouter({ routeTree })
