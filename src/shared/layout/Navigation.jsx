import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { FiMenu, FiX, FiChevronDown, FiLogOut, FiUser } from 'react-icons/fi';
import { toast } from 'react-hot-toast';
import API from '../../api/axios';
import { setUserData } from '../../store/userSlice';
import { navigationLinks } from './navigationLinks';
export function Brand() {
  return <Link to="/" aria-label="Ranbhoomi home" className="flex shrink-0 items-center gap-2.5 text-base font-semibold tracking-tight text-zinc-100">
    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-orange-500 font-mono text-lg font-bold text-zinc-950" aria-hidden="true">R</span>
    <span>ranbhoomi<span className="text-orange-400">.</span></span>
  </Link>;
}
export default function Navigation() {
  const {
    userData
  } = useSelector(state => state.user);
  const [open, setOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const menuRef = useRef(null);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const {
    pathname
  } = useLocation();
  useEffect(() => {
    const close = event => {
      if (event.type === 'keydown' && event.key !== 'Escape') return;
      if (event.type === 'keydown' || !menuRef.current?.contains(event.target)) {
        setProfileOpen(false);
        setOpen(false);
      }
    };
    document.addEventListener('pointerdown', close);
    document.addEventListener('keydown', close);
    return () => {
      document.removeEventListener('pointerdown', close);
      document.removeEventListener('keydown', close);
    };
  }, []);
  const logout = async () => {
    setLoggingOut(true);
    try {
      await API.get('/auth/logout');
      dispatch(setUserData(null));
      navigate('/');
      setProfileOpen(false);
      toast.success('You’re signed out.');
    } catch {
      toast.error('Couldn’t sign out. Please try again.');
    } finally {
      setLoggingOut(false);
    }
  };
  const linkClass = ({
    isActive
  }) => `flex h-14 items-center border-b-2 px-3 text-sm transition-colors ${isActive ? 'border-orange-500 text-zinc-100' : 'border-transparent text-zinc-400 hover:text-zinc-100'}`;
  return <header className="relative z-40 border-b border-zinc-800 bg-zinc-900" ref={menuRef}>
      <div className="mx-auto flex h-14 max-w-[1440px] items-center justify-between gap-5 px-4 sm:px-6 lg:px-8">
        <Brand />
        <nav aria-label="Main navigation" className="mr-auto hidden items-center lg:flex">
          {navigationLinks.map(link => <NavLink key={link.path} to={link.path} className={linkClass}>{link.title}</NavLink>)}
        </nav>
        <div className="flex items-center gap-3">
          <Link to="/premium" className="hidden rounded-md border border-orange-500/30 bg-orange-500/10 px-3 py-1.5 text-sm font-medium text-orange-300 sm:block">Premium</Link>
          {userData ? <div className="relative">
            <button aria-label="Account menu" aria-expanded={profileOpen} onClick={() => setProfileOpen(value => !value)} className="flex items-center gap-2 rounded-md px-2 py-1.5 hover:bg-zinc-800">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-zinc-700 text-sm text-zinc-100">{(userData.name || userData.username || 'U')[0].toUpperCase()}</span><FiChevronDown size={13} />
            </button>
            {profileOpen && <div className="absolute right-0 top-11 w-56 rounded-lg border border-zinc-700 bg-zinc-900 p-1.5">
              <p className="truncate border-b border-zinc-800 px-3 py-2 text-sm font-medium">{userData.name || userData.username}</p>
              <Link to={`/profile/${userData.username}`} onClick={() => setProfileOpen(false)} className="flex items-center gap-2 rounded px-3 py-2 text-sm hover:bg-zinc-800"><FiUser /> My profile</Link>
              {['admin', 'master'].includes(userData.role) && <Link to="/admin/problems" className="block rounded px-3 py-2 text-sm hover:bg-zinc-800" onClick={() => setProfileOpen(false)}>Administration</Link>}
              {userData.role === 'master' && <Link to="/admin/dashboard" className="block rounded px-3 py-2 text-sm hover:bg-zinc-800" onClick={() => setProfileOpen(false)}>Master dashboard</Link>}
              <button disabled={loggingOut} onClick={logout} className="flex w-full items-center gap-2 rounded px-3 py-2 text-sm hover:bg-zinc-800"><FiLogOut />{loggingOut ? 'Signing out…' : 'Sign out'}</button>
            </div>}
          </div> : <Link to="/login" className="rounded-md px-3 py-1.5 text-sm text-zinc-200 hover:bg-zinc-800">Sign in</Link>}
          <button className="rounded-md p-2 text-zinc-200 hover:bg-zinc-800 lg:hidden" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(value => !value)}>{open ? <FiX size={20} /> : <FiMenu size={20} />}</button>
        </div>
      </div>
      {open && <nav id="mobile-navigation" aria-label="Mobile navigation" className="border-t border-zinc-800 px-4 py-3 lg:hidden">
        {[...navigationLinks, {
        title: 'Premium',
        path: '/premium'
      }].map(link => <Link key={link.path} to={link.path} onClick={() => setOpen(false)} aria-current={pathname === link.path ? 'page' : undefined} className={`block rounded-md px-3 py-2.5 text-sm ${pathname === link.path ? 'bg-zinc-800 text-orange-400' : 'text-zinc-300 hover:bg-zinc-800'}`}>{link.title}</Link>)}
      </nav>}
    </header>;
}
