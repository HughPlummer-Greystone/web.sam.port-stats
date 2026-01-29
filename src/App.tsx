import { useRoutes, Navigate } from 'react-router-dom'
import PortStats from './modules/portstats/pages/PortStatsPage'
import Details from './modules/details/pages/DetailsPage'

export default function App() {
  const element = useRoutes(
    [
      {
        path: '/',
        element: <Navigate to="/portstats" replace />
      },
      {
        path: '/portstats',
        element: <PortStats />
      },
      {
        path: '/details',
        element: <Details />
      }
    ]
  )

  return element;
}