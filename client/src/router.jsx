import { createBrowserRouter } from 'react-router-dom'
import App from './App'
import Home from './pages/Home'
import ErrorPage from './pages/ErrorPage'

// Every page except Home is downloaded when first visited. React Router keeps
// the current page on screen until the next one is ready.
const lazyPage = (load) => async () => {
  try {
    return { Component: (await load()).default }
  } catch (error) {
    // After a new deploy, a tab left open may ask for a page file that no longer
    // exists. Reload once to pick up the new version.
    const last = Number(sessionStorage.getItem('reloaded-at') || 0)
    if (Date.now() - last < 10000) throw error
    sessionStorage.setItem('reloaded-at', String(Date.now()))
    window.location.reload()
    return new Promise(() => {}) // stay on this page until the reload happens
  }
}

export const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    errorElement: <ErrorPage />,
    HydrateFallback: () => <div className='min-h-screen' />,
    children: [
      { index: true, element: <Home /> },
      { path: 'about', lazy: lazyPage(() => import('./pages/About')) },
      { path: 'about/what-is-220', lazy: lazyPage(() => import('./pages/WhatIs220')) },
      { path: 'about/mission-vision', lazy: lazyPage(() => import('./pages/MissionVision')) },
      { path: 'about/beliefs', lazy: lazyPage(() => import('./pages/Beliefs')) },
      { path: 'serve', lazy: lazyPage(() => import('./pages/Serve')) },
      { path: 'events/:slug?', lazy: lazyPage(() => import('./pages/Events')) },
      { path: 'sermons', lazy: lazyPage(() => import('./pages/Sermons')) },
      { path: 'contact', lazy: lazyPage(() => import('./pages/Contact')) },
      { path: 'give', lazy: lazyPage(() => import('./pages/Give')) },
    ],
  },
])
