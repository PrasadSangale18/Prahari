
const fs = require("fs");
let content = fs.readFileSync("src/components/layout/Navbar.tsx", "utf8").replace(/\r\n/g, "\n");

let startIdx = content.indexOf(`<div className="p-2 space-y-1">`);
let endIdx = content.indexOf(`            </div>\n          )}\n        </div>`, startIdx);

if (startIdx !== -1 && endIdx !== -1) {
  let newContent = content.substring(0, startIdx) + 
`<div className="p-2 space-y-1">
                <button
                  onClick={logout}
                  className="w-full text-left px-3 py-2.5 text-xs font-bold text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl transition-colors flex items-center gap-3"
                >
                  <LogOut className="w-4 h-4 text-red-500/70" />
                  Secure Sign Out
                </button>
              </div>\n` + content.substring(endIdx);
  fs.writeFileSync("src/components/layout/Navbar.tsx", newContent);
  console.log("Replaced successfully!");
} else {
  console.log("Could not find bounds.", startIdx, endIdx);
}

