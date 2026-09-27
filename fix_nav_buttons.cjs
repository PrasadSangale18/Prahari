
const fs = require("fs");
let content = fs.readFileSync("src/components/layout/Navbar.tsx", "utf8");

// We know the buttons are inside the user dropdown menu, right before Secure Sign Out.
// Let us split by "Secure Sign Out" and replace the stuff before it.
let parts = content.split("Secure Sign Out");
if (parts.length > 1) {
  // parts[0] contains the buttons.
  // Find the start of the Account button.
  let accountBtnStart = parts[0].indexOf("<button\\n                    onClick={() => {\\n                      navigate('/profile');");
  if (accountBtnStart === -1) {
    accountBtnStart = parts[0].lastIndexOf("<button", parts[0].indexOf("<User className="));
  }
  
  if (accountBtnStart !== -1) {
    // Cut everything from the start of the Account button to the end of parts[0]
    parts[0] = parts[0].substring(0, accountBtnStart);
  }
  content = parts.join("Secure Sign Out");
}

fs.writeFileSync("src/components/layout/Navbar.tsx", content);

