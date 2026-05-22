import { Outlet, RouterProvider, createBrowserRouter } from 'react-router-dom'
import Layout from './components/layout/Layout'
import CursorCandle from './components/layout/CursorCandle'
import AmbientToggle from './components/ui/AmbientToggle'
import LoadingScreen from './components/effects/LoadingScreen'
import Home from './routes/Home'
import Category from './routes/Category'
import ProductDetail from './routes/ProductDetail'
import About from './routes/About'

/**
 * Global overlays that live above every route. Sits at the root of the
 * route tree so things like the loading screen and the custom cursor mount
 * once and stay across navigations.
 */
function RootOverlays() {
  return (
    <>
      <LoadingScreen />
      <CursorCandle />
      <AmbientToggle />
      <Outlet />
    </>
  )
}

const router = createBrowserRouter([
  {
    element: <RootOverlays />,
    children: [
      {
        element: <Layout />,
        children: [
          { path: '/',                   element: <Home /> },
          { path: '/category/:slug',     element: <Category /> },
          { path: '/products/:slug',     element: <ProductDetail /> },
          { path: '/about',              element: <About /> },
        ],
      },
    ],
  },
])

export default function App() {
  return <RouterProvider router={router} />
}
