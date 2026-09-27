const fs = require('fs');
const file = 'src/context/SafetyContext.tsx';
let content = fs.readFileSync(file, 'utf8');

// Replace imports
content = content.replace("import { auth } from '../config/firebase';", "import { supabase, isSupabaseConfigured } from '../config/supabase';");
content = content.replace("import { signInWithEmailAndPassword, signOut, onAuthStateChanged } from 'firebase/auth';", "");

const replacement = `
  useEffect(() => {
    if (!isSupabaseConfigured) return;

    const unsubscribe = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        setUser({
          name: session.user.email?.split('@')[0].toUpperCase() || 'User',
          email: session.user.email || '',
          role: 'Chief HSE Superintendent',
          badgeId: 'OIL-HSE-' + session.user.id.substring(0, 4).toUpperCase(),
          department: 'HSE & Process Risk Management',
          site: 'Duliajan Headquarters'
        });
      } else {
        setUser(null);
      }
    });
    return () => unsubscribe.data.subscription.unsubscribe();
  }, []);

  const login = async (email: string, pass: string): Promise<boolean> => {
    if (!isSupabaseConfigured) {
      setUser({
        name: email.toLowerCase() === 'prasadsangale@oilindia.in' ? 'Prasad Sangale' : (email.split('@')[0].toUpperCase() || 'Prasad Sangale'),
        email: email,
        role: 'Chief HSE Superintendent',
        badgeId: 'OIL-HSE-4491',
        department: 'HSE & Process Risk Management',
        site: 'Duliajan Headquarters'
      });
      addToast('Authenticated (Mock)', 'Welcome back to Prahari Intelligence Console.', 'success');
      return true;
    }
    try {
      const { error } = await supabase.auth.signInWithPassword({ email, password: pass });
      if (error) throw error;
      addToast('Authenticated', 'Welcome back to Prahari Intelligence Console.', 'success');
      return true;
    } catch (error: any) {
      addToast('Authentication Failed', error.message, 'error');
      return false;
    }
  };

  const logout = async () => {
    if (!isSupabaseConfigured) {
      setUser(null);
      return;
    }
    await supabase.auth.signOut();
    setUser(null);
  };
`;

// Use a more precise regex to only replace the auth hook
const regex = /  useEffect\(\(\) => \{\s*const unsubscribe = onAuthStateChanged[\s\S]*?const logout = async \(\) => \{\s*await signOut\(auth\);\s*setUser\(null\);\s*\};/m;
content = content.replace(regex, replacement.trim());

fs.writeFileSync(file, content, 'utf8');
console.log('Done proper rewrite');
