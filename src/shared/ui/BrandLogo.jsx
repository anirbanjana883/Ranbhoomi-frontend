import { Link } from 'react-router-dom';

export default function BrandLogo({ compact = false, className = '' }) {
  return <Link to="/" aria-label="Ranbhoomi home" className={`brand-logo ${compact ? 'brand-logo-compact' : ''} ${className}`}>
    <img src={compact ? '/logo.png' : '/ranbhoomi-wordmark.png'} alt="Ranbhoomi" width={compact ? 382 : 1500} height={compact ? 463 : 500} />
  </Link>;
}
