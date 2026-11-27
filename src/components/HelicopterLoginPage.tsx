import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  RotateCcw,
  Eye,
  EyeOff,
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  LogOut,
} from 'lucide-react';
import {
  createHelicopterScene,
  type HelicopterSceneController,
} from '../three/helicopterScene';

interface HelicopterLoginPageProps {
  initialMode?: 'signin' | 'signup';
  userName?: string | null;
  onBack: () => void;
  onAuthSuccess: (userName: string) => void;
  onSignOut?: () => void;
}

export function HelicopterLoginPage({
  initialMode = 'signin',
  userName = null,
  onBack,
  onAuthSuccess,
  onSignOut,
}: HelicopterLoginPageProps) {
  const canvasMountRef = useRef<HTMLDivElement>(null);
  const controllerRef = useRef<HelicopterSceneController | null>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  const [unrollProgress, setUnrollProgress] = useState(0);
  const [webglError, setWebglError] = useState(false);
  const [dockCollapsed, setDockCollapsed] = useState(false);

  const [mode, setMode] = useState<'signin' | 'signup'>(initialMode);
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [forgotNotice, setForgotNotice] = useState(false);

  useEffect(() => {
    const mountEl = canvasMountRef.current;
    if (!mountEl) return;

    let controller: HelicopterSceneController | null = null;
    try {
      controller = createHelicopterScene(mountEl, {
        onUnrollProgress: (p) => setUnrollProgress(p),
        onCardScreenRect: (rect) => {
          if (!cardRef.current) return;
          cardRef.current.style.left = `${rect.left}px`;
          cardRef.current.style.top = `${rect.top}px`;
          cardRef.current.style.width = `${rect.width}px`;
          cardRef.current.style.height = `${rect.height}px`;
        },
        onContextError: () => setWebglError(true),
      });
      controllerRef.current = controller;
    } catch {
      setWebglError(true);
      setUnrollProgress(1);
    }

    return () => {
      controller?.dispose();
      controllerRef.current = null;
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onBack();
      if (e.key === 'h' || e.key === 'H') {
        if (
          document.activeElement?.tagName !== 'INPUT' &&
          document.activeElement?.tagName !== 'TEXTAREA'
        ) {
          setDockCollapsed((prev) => !prev);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onBack]);

  const handleReplay = () => {
    setError('');
    setForgotNotice(false);
    controllerRef.current?.replay();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setForgotNotice(false);

    if (!username.trim()) {
      setError(mode === 'signin' ? 'Please enter your username.' : 'Please enter your name.');
      return;
    }
    if (mode === 'signup' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (password.length < 4) {
      setError('Password must be at least 4 characters.');
      return;
    }

    setError('');
    const displayName = username.trim().split(/[\s@]+/)[0] || 'Traveler';
    onAuthSuccess(displayName);
  };

  const clipBottomPercent = Math.max(0, Math.round((1 - unrollProgress) * 100));
  const isInteractive = unrollProgress > 0.88 || webglError;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-[#1366C5] select-none">
      {/* Isolated WebGL Canvas Container */}
      {!webglError && (
        <div
          ref={canvasMountRef}
          className="absolute inset-0 w-full h-full"
          aria-hidden="true"
        />
      )}

      {/* Top-Left Minimal Return Action */}
      <div className="fixed top-5 left-5 z-20">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/95 hover:bg-white text-slate-900 text-sm font-semibold shadow-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          <ArrowLeft className="w-4 h-4 text-[#1496D4]" />
          <span>Asad Web Site</span>
        </button>
      </div>

      {/* Projected 3D Scroll Banner Semantic DOM Form */}
      <div
        ref={cardRef}
        className={
          webglError
            ? 'fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[340px] max-w-[92vw] z-10'
            : 'fixed z-10 flex flex-col justify-center'
        }
        style={
          webglError
            ? undefined
            : {
                left: '50%',
                top: '28%',
                width: '340px',
                height: '420px',
                clipPath: `inset(0 0 ${clipBottomPercent}% 0)`,
                opacity: unrollProgress > 0.08 ? 1 : 0,
                pointerEvents: isInteractive ? 'auto' : 'none',
                transition: 'opacity 140ms ease-out',
              }
        }
      >
        <div
          className={`w-full h-full rounded-sm px-6 sm:px-7 py-6 flex flex-col justify-between select-text ${
            webglError ? 'bg-white rounded-2xl shadow-2xl border border-slate-100' : 'bg-white/98'
          }`}
        >
          {userName ? (
            <div className="my-auto text-center space-y-5">
              <div className="w-12 h-12 rounded-full bg-[#E6F5FC] text-[#166FD6] font-display font-bold text-lg flex items-center justify-center mx-auto">
                {userName.slice(0, 1).toUpperCase()}
              </div>
              <div>
                <h1 className="font-display text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
                  Signed in as {userName}
                </h1>
                <p className="mt-1 text-xs sm:text-sm text-slate-500">
                  Your Asad Web Site account is active
                </p>
              </div>
              <div className="space-y-2.5 pt-2">
                <button
                  type="button"
                  onClick={onBack}
                  className="w-full py-2.5 rounded-lg bg-[#166FD6] hover:bg-[#125BB0] text-white text-sm font-semibold shadow-sm transition-colors"
                >
                  Continue to Asad Web Site
                </button>
                <button
                  type="button"
                  onClick={() => onSignOut?.()}
                  className="w-full py-2.5 rounded-lg border border-slate-200 hover:border-rose-200 hover:bg-rose-50 text-slate-700 hover:text-rose-700 text-sm font-semibold transition-colors inline-flex items-center justify-center gap-2"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Log Out</span>
                </button>
              </div>
            </div>
          ) : (
            <>
              <div className="text-center">
                <h1 className="font-display text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
                  {mode === 'signin' ? 'Welcome Back' : 'Create Account'}
                </h1>
                <p className="mt-1 text-xs sm:text-sm text-slate-500">
                  {mode === 'signin' ? 'Sign in to continue' : 'Join Asad Web Site to book & explore'}
                </p>
              </div>

          <form onSubmit={handleSubmit} className="space-y-3.5 my-auto pt-3" noValidate>
            <div>
              <label
                htmlFor="heli-username"
                className="block text-[11px] font-bold tracking-wider text-slate-600 mb-1"
              >
                {mode === 'signin' ? 'USERNAME' : 'FULL NAME'}
              </label>
              <input
                id="heli-username"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder={mode === 'signin' ? 'Enter username' : 'Enter your name'}
                className="w-full px-3 py-2.5 rounded-lg border border-slate-200 bg-slate-50/70 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#166FD6]"
              />
            </div>

            {mode === 'signup' && (
              <div>
                <label
                  htmlFor="heli-email"
                  className="block text-[11px] font-bold tracking-wider text-slate-600 mb-1"
                >
                  EMAIL
                </label>
                <input
                  id="heli-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter email address"
                  className="w-full px-3 py-2.5 rounded-lg border border-slate-200 bg-slate-50/70 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#166FD6]"
                />
              </div>
            )}

            <div>
              <label
                htmlFor="heli-password"
                className="block text-[11px] font-bold tracking-wider text-slate-600 mb-1"
              >
                PASSWORD
              </label>
              <div className="relative flex items-center">
                <input
                  id="heli-password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password"
                  className="w-full pl-3 pr-9 py-2.5 rounded-lg border border-slate-200 bg-slate-50/70 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#166FD6]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-2.5 text-slate-400 hover:text-slate-700"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {mode === 'signin' && (
              <div className="flex items-center justify-between text-xs pt-0.5">
                <label className="inline-flex items-center gap-1.5 text-slate-600 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="rounded border-slate-300 accent-[#166FD6]"
                  />
                  <span>Remember me</span>
                </label>

                <button
                  type="button"
                  onClick={() => setForgotNotice(true)}
                  className="font-medium text-slate-500 hover:text-[#166FD6] transition-colors"
                >
                  Forgot password?
                </button>
              </div>
            )}

            {error && (
              <p className="text-xs font-medium text-rose-600" role="alert">
                {error}
              </p>
            )}

            {forgotNotice && (
              <p className="text-xs font-medium text-emerald-700 flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                <span>Password reset instructions sent if an account exists.</span>
              </p>
            )}

            <button
              type="submit"
              className="w-full py-2.5 rounded-lg bg-[#166FD6] hover:bg-[#125BB0] text-white text-sm font-semibold shadow-sm transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#166FD6]"
            >
              {mode === 'signin' ? 'Sign In' : 'Sign Up'}
            </button>
          </form>

          <div className="pt-2 text-center text-xs text-slate-500">
            {mode === 'signin' ? (
              <>
                Don&apos;t have an account?{' '}
                <button
                  type="button"
                  onClick={() => {
                    setMode('signup');
                    setError('');
                    setForgotNotice(false);
                  }}
                  className="font-semibold text-[#166FD6] hover:underline"
                >
                  Sign up
                </button>
              </>
            ) : (
              <>
                Already have an account?{' '}
                <button
                  type="button"
                  onClick={() => {
                    setMode('signin');
                    setError('');
                    setForgotNotice(false);
                  }}
                  className="font-semibold text-[#166FD6] hover:underline"
                >
                  Sign in
                </button>
              </>
            )}
          </div>
            </>
          )}
        </div>
      </div>

      {/* Collapsible Bottom Control Dock (Zero backdrop-blur over WebGL) */}
      <div
        className="fixed bottom-4 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center transition-transform duration-200"
        style={{
          transform: dockCollapsed
            ? 'translate(-50%, calc(100% - 34px))'
            : 'translate(-50%, 0)',
        }}
      >
        <button
          type="button"
          onClick={() => setDockCollapsed((prev) => !prev)}
          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-t-lg bg-slate-950/85 text-white/90 text-[11px] font-semibold border border-b-0 border-white/15 hover:bg-slate-950"
        >
          {dockCollapsed ? (
            <>
              <ChevronUp className="w-3.5 h-3.5" />
              <span>Show Controls</span>
            </>
          ) : (
            <>
              <ChevronDown className="w-3.5 h-3.5" />
              <span>Hide Controls</span>
            </>
          )}
        </button>

        <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-950/90 border border-white/15 shadow-xl text-white">
          {userName ? (
            <button
              type="button"
              onClick={() => onSignOut?.()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-rose-500/90 hover:bg-rose-600 text-xs font-semibold transition-colors whitespace-nowrap"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Log Out</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={handleReplay}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1496D4] hover:bg-[#0E7DB4] text-xs font-semibold transition-colors whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Replay Drop</span>
            </button>
          )}

          {userName ? (
            <button
              type="button"
              onClick={handleReplay}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-semibold transition-colors whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Replay Drop</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                setMode((m) => (m === 'signin' ? 'signup' : 'signin'));
                setError('');
              }}
              className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-semibold transition-colors whitespace-nowrap"
            >
              {mode === 'signin' ? 'Switch to Sign Up' : 'Switch to Sign In'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
