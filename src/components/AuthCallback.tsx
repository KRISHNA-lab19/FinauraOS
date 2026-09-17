import React, { useEffect, useState } from 'react';
import { Loader2, AlertCircle, ArrowRight, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { supabase, mapSupabaseUserToAccount } from '../lib/supabase';
import { checkAndGetFinauraProfile } from '../lib/profile';
import { UserAccount, BusinessProfile } from '../types';
import { FinauraLogoMark } from './FinauraLogo';

interface AuthCallbackProps {
  onSuccess: (user: UserAccount, profile: BusinessProfile, destination: '/dashboard' | '/onboarding') => void;
  onNavigateToSignIn: (errorMessage?: string) => void;
}

export const AuthCallback: React.FC<AuthCallbackProps> = ({
  onSuccess,
  onNavigateToSignIn,
}) => {
  const [statusText, setStatusText] = useState<string>('Verifying Google authentication with Supabase...');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isCompleted, setIsCompleted] = useState<boolean>(false);

  useEffect(() => {
    let isMounted = true;

    async function handleAuthCallback() {
      try {
        // 1. Check for errors returned in query parameters or hash
        const searchParams = new URLSearchParams(window.location.search);
        const hash = window.location.hash.substring(1);
        const hashParams = new URLSearchParams(hash);

        const errorParam = searchParams.get('error') || hashParams.get('error');
        const errorDescription =
          searchParams.get('error_description') ||
          hashParams.get('error_description') ||
          searchParams.get('message');

        if (errorParam || errorDescription) {
          const formattedError = decodeURIComponent(
            errorDescription || errorParam || 'Authentication failed with provider'
          ).replace(/\+/g, ' ');
          if (isMounted) {
            setErrorMessage(`Google OAuth Error: ${formattedError}`);
          }
          return;
        }

        // 2. Exchange authorization code for session if present (PKCE Flow)
        const code = searchParams.get('code');
        if (code) {
          setStatusText('Exchanging authorization code with Supabase...');
          const { error: exchangeError } = await supabase.auth.exchangeCodeForSession(code);
          if (exchangeError) {
            if (isMounted) {
              setErrorMessage(`Authentication exchange error: ${exchangeError.message}`);
            }
            return;
          }
        }

        // 3. Retrieve authenticated Supabase user session
        setStatusText('Retrieving authenticated Supabase session...');
        let { data: { session }, error: sessionError } = await supabase.auth.getSession();

        if (sessionError) {
          if (isMounted) {
            setErrorMessage(`Failed retrieving Supabase session: ${sessionError.message}`);
          }
          return;
        }

        // If session is still propagating, listen briefly for auth state change
        if (!session?.user) {
          await new Promise<void>((resolve) => {
            const timeout = setTimeout(() => resolve(), 3000);
            const { data: listener } = supabase.auth.onAuthStateChange((_event, currentSession) => {
              if (currentSession?.user) {
                session = currentSession;
                clearTimeout(timeout);
                listener.subscription.unsubscribe();
                resolve();
              }
            });
          });
        }

        const authUser = session?.user;
        if (!authUser) {
          if (isMounted) {
            setErrorMessage('No active Google authentication session found. Please sign in again.');
          }
          return;
        }

        if (!isMounted) return;
        const userAccount = mapSupabaseUserToAccount(authUser);

        // 4. Retrieve or Create FINAURA Profile
        setStatusText('Checking FINAURA profile and onboarding status...');
        const profileResult = await checkAndGetFinauraProfile(authUser);

        if (!isMounted) return;

        // 5. Determine destination based on onboarding_completed
        // - New user → /onboarding
        // - Existing user with onboarding_completed = true → /dashboard
        // - Existing user with onboarding_completed = false → /onboarding
        const destination: '/dashboard' | '/onboarding' = profileResult.onboarding_completed
          ? '/dashboard'
          : '/onboarding';

        setIsCompleted(true);
        setStatusText(
          profileResult.onboarding_completed
            ? 'Account verified! Redirecting to Dashboard...'
            : 'Welcome to FINAURA! Starting Guided Setup...'
        );

        // Allow micro-animation to resolve
        setTimeout(() => {
          if (isMounted) {
            onSuccess(userAccount, profileResult.profile, destination);
          }
        }, 500);
      } catch (err: any) {
        if (isMounted) {
          setErrorMessage(err?.message || 'An unexpected error occurred during authentication.');
        }
      }
    }

    handleAuthCallback();

    return () => {
      isMounted = false;
    };
  }, [onSuccess]);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6 text-slate-900 font-sans">
      <div className="w-full max-w-md bg-white rounded-2xl border border-slate-200 shadow-sm p-8 text-center space-y-6">
        
        {/* Brand Logo */}
        <div className="inline-flex items-center justify-center p-3 rounded-2xl bg-slate-50 border border-slate-100 shadow-xs">
          <FinauraLogoMark size={40} />
        </div>

        {/* Dynamic State: Error vs Loading */}
        {errorMessage ? (
          <div className="space-y-4">
            <div className="w-12 h-12 rounded-full bg-red-50 text-red-600 flex items-center justify-center mx-auto">
              <AlertCircle className="w-6 h-6" />
            </div>

            <div className="space-y-1">
              <h2 className="text-lg font-bold text-slate-900">Authentication Issue</h2>
              <p className="text-xs text-slate-600 leading-relaxed max-w-xs mx-auto">
                {errorMessage}
              </p>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => onNavigateToSignIn(errorMessage)}
                className="w-full h-11 bg-slate-900 hover:bg-black text-white text-xs font-bold rounded-xl flex items-center justify-center gap-2 cursor-pointer transition-colors shadow-xs"
              >
                <span>Return to Sign In</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-700 flex items-center justify-center mx-auto">
              {isCompleted ? (
                <CheckCircle2 className="w-6 h-6 text-emerald-600 animate-in zoom-in-50" />
              ) : (
                <Loader2 className="w-6 h-6 text-emerald-600 animate-spin" />
              )}
            </div>

            <div className="space-y-1.5">
              <h2 className="text-base font-bold text-slate-900">
                {isCompleted ? 'Authentication Complete' : 'Connecting with Google'}
              </h2>
              <p className="text-xs text-slate-500 font-medium">
                {statusText}
              </p>
            </div>

            <div className="pt-2 flex items-center justify-center gap-2 text-[11px] text-slate-400">
              <ShieldCheck className="w-3.5 h-3.5 text-slate-400" />
              <span>Supabase Project: vnopxarfmzzmygsqsdhq</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
