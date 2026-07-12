const fs = require('fs');
const path = require('path');

const src = "e:\\New folder (5)\\assests\\linkedin.png";
const dest = "e:\\New folder (5)\\src\\assets\\linkedin.png";

try {
    if (fs.existsSync(src)) {
        fs.copyFileSync(src, dest);
        fs.writeFileSync("copy_log.txt", "SUCCESS: Copied linkedin.png");
    } else {
        fs.writeFileSync("copy_log.txt", "ERROR: Source file not found: " + src);
    }
} catch (err) {
    fs.writeFileSync("copy_log.txt", "ERROR: " + err.message);
}
