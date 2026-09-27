const fs = require('fs');
const file = 'src/components/layout/Navbar.tsx';
let content = fs.readFileSync(file, 'utf8');

content = content.replace('<button\n          onClick={onMenuToggle}', '<button aria-label="Toggle Mobile Menu"\n          onClick={onMenuToggle}');
content = content.replace('<button\n          onClick={onDesktopMenuToggle}', '<button aria-label="Toggle Desktop Menu"\n          onClick={onDesktopMenuToggle}');
content = content.replace('<button\n          onClick={toggleDarkMode}', '<button aria-label="Toggle Dark Mode"\n          onClick={toggleDarkMode}');
content = content.replace('<button\n            onClick={() => {\n              setShowNotifications(!showNotifications);', '<button aria-label="View Notifications"\n            onClick={() => {\n              setShowNotifications(!showNotifications);');
content = content.replace('<button\n            onClick={() => {\n              setShowUserMenu(!showUserMenu);', '<button aria-label="Open User Menu"\n            onClick={() => {\n              setShowUserMenu(!showUserMenu);');

fs.writeFileSync(file, content, 'utf8');
console.log('Done navbar labels');
