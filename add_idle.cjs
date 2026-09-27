const fs = require('fs');
const file = 'src/context/SafetyContext.tsx';
let content = fs.readFileSync(file, 'utf8');

const idleLogic = `
  // Idle Session Auto-Logout (15 minutes)
  useEffect(() => {
    if (!user) return; // Only track idle when logged in

    let timeout: NodeJS.Timeout;

    const resetTimer = () => {
      clearTimeout(timeout);
      timeout = setTimeout(() => {
        logout();
        addToast('Session Expired', 'You have been automatically logged out due to inactivity for security reasons.', 'warning');
      }, 15 * 60 * 1000); // 15 minutes
    };

    // Events to track user activity
    const events = ['mousedown', 'mousemove', 'keypress', 'scroll', 'touchstart'];
    events.forEach(event => document.addEventListener(event, resetTimer));
    resetTimer(); // Initialize

    return () => {
      clearTimeout(timeout);
      events.forEach(event => document.removeEventListener(event, resetTimer));
    };
  }, [user]);

  const login = async`;

content = content.replace("  const login = async", idleLogic.trimStart());

fs.writeFileSync(file, content, 'utf8');
console.log('Done idle logic');
