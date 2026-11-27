import decode from 'jwt-decode';
// for login and sigUp
const getUserInfo = (cookieHeader) => {
  let token = null;
  if (typeof cookieHeader === 'string') {
    token = cookieHeader;
  } else if (cookieHeader && cookieHeader[0]) {
    token = cookieHeader[0].split('=')[1];
  }
  if (token) {
    const decoded = decode(token);

    return decoded;
  }
  return null;
};

export default getUserInfo;
