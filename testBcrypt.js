// testBcrypt.js
const bcrypt = require('bcryptjs');

bcrypt.hash('test', 10, function(err, hash) {
  if (err) {
    console.error('Error hashing:', err);
  } else {
    console.log('Hash:', hash);
  }
});
