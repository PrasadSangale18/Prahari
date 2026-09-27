const fs = require('fs');
const file = 'src/pages/Login.tsx';
let content = fs.readFileSync(file, 'utf8');

const replacement = `
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    const success = await login(email, password);
    setIsLoading(false);
    if (success) {
      navigate('/');
    }
  };
`;

const regex = /const handleSubmit = async \(e: React\.FormEvent\) => \{[\s\S]*?\}, 600\);\r?\n\s*\};/;
content = content.replace(regex, replacement.trim());

fs.writeFileSync(file, content, 'utf8');
console.log('Done Login.tsx!');
