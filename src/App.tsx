import { useRoutes, Navigate } from 'react-router-dom'
import PortStats from './modules/portstats/pages/PortStatsPage'
import EditReports from './modules/editreports/pages/EditReportsPage'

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
        path: '/editreports',
        element: <EditReports />
      }
    ]
  )

  return element;
}