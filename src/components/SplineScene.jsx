import { Suspense, lazy } from 'react';

// Lazy load Spline to keep the initial page load fast
const Spline = lazy(() => import('@splinetool/react-spline'));

export function SplineScene({ scene, className }) {
  return (
    <div className={className}>
      <Suspense 
        fallback={
          <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <span style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 700, fontSize: '0.875rem', letterSpacing: '0.1em' }}>
              LOADING 3D...
            </span>
          </div>
        }
      >
        <Spline scene={scene} />
      </Suspense>
    </div>
  );
}
