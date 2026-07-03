import bcrypt from 'bcryptjs';

const password = 'adminPassword123!';
const salt = await bcrypt.genSalt(10);
const hash = await bcrypt.hash(password, salt);

console.log('Generated hash for "adminPassword123!":');
console.log(hash);
console.log('\nCopy this hash and use it in MongoDB update command.');
