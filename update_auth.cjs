const fs = require('fs');
const file = 'src/context/SafetyContext.tsx';
let content = fs.readFileSync(file, 'utf8');

// 1. Add imports
content = content.replace("import React, { createContext, useContext, useState, useEffect } from 'react';", "import React, { createContext, useContext, useState, useEffect } from 'react';\nimport { auth } from '../config/firebase';\nimport { signInWithEmailAndPassword, signOut, onAuthStateChanged } from 'firebase/auth';");

// 2. Update interface
content = content.replace("login: (email: string, pass: string) => boolean;", "login: (email: string, pass: string) => Promise<boolean>;");

// 3. Replace login and logout functions
const replacement = `
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      if (firebaseUser) {
        setUser({
          name: firebaseUser.email?.split('@')[0].toUpperCase() || 'User',
          email: firebaseUser.email || '',
          role: 'Chief HSE Superintendent',
          badgeId: 'OIL-HSE-' + firebaseUser.uid.substring(0, 4).toUpperCase(),
          department: 'HSE & Process Risk Management',
          site: 'Duliajan Headquarters'
        });
      } else {
        setUser(null);
      }
    });
    return () => unsubscribe();
  }, []);

  const login = async (email: string, pass: string): Promise<boolean> => {
    try {
      await signInWithEmailAndPassword(auth, email, pass);
      addToast('Authenticated', 'Welcome back to Prahari Intelligence Console.', 'success');
      return true;
    } catch (error: any) {
      addToast('Authentication Failed', error.message, 'error');
      return false;
    }
  };

  const logout = async () => {
    await signOut(auth);
    setUser(null);
  };
`;

const regex = /const login = \(email: string, _pass: string\): boolean => \{[\s\S]*?setUser\(null\);\r?\n\s*\};/;
content = content.replace(regex, replacement);

fs.writeFileSync(file, content, 'utf8');
console.log('Done!');
