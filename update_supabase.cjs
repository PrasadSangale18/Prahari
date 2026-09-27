const fs = require('fs');
const file = 'src/context/SafetyContext.tsx';
let content = fs.readFileSync(file, 'utf8');

// Replace imports
content = content.replace("import { auth } from '../config/firebase';", "import { supabase } from '../config/supabase';");
content = content.replace("import { signInWithEmailAndPassword, signOut, onAuthStateChanged } from 'firebase/auth';", "");

// Replace logic
const replacement = `
  useEffect(() => {
    // Initial session check
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user) {
        setUser({
          name: session.user.email?.split('@')[0].toUpperCase() || 'User',
          email: session.user.email || '',
          role: 'Chief HSE Superintendent',
          badgeId: 'OIL-HSE-' + session.user.id.substring(0, 4).toUpperCase(),
          department: 'HSE & Process Risk Management',
          site: 'Duliajan Headquarters'
        });
      }
    });

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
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

    return () => subscription.unsubscribe();
  }, []);

  const login = async (email: string, pass: string): Promise<boolean> => {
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
    await supabase.auth.signOut();
    setUser(null);
  };
`;

// It's a bit tricky to replace the whole block again because we changed it last time.
// Let's just use regex to grab from useEffect down to the end of logout.
const regex = /useEffect\(\(\) => \{\s*const unsubscribe = onAuthStateChanged[\s\S]*?const logout = async \(\) => \{\s*await signOut\(auth\);\s*setUser\(null\);\s*\};/m;
content = content.replace(regex, replacement.trim());

fs.writeFileSync(file, content, 'utf8');
console.log('Done Supabase rewrite!');
